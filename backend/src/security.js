'use strict';

// SEC-2026-12-14-380: xác thực API key, CORS allowlist, rate-limit và
// validate đầu vào cho các endpoint POST (telemetry / AI / actuators).
//
// Cấu hình qua biến môi trường (xem backend/.env.example):
//   API_KEY            khóa chính (hoặc DEVICE_API_KEY)
//   API_KEYS           danh sách khóa bổ sung, ngăn cách bằng dấu phẩy
//   CORS_ORIGINS       danh sách origin dashboard được phép, dấu phẩy
//   RATE_LIMIT_MAX     số request POST tối đa / cửa sổ / IP (mặc định 120)
//   RATE_LIMIT_WINDOW_MS  độ dài cửa sổ rate-limit (mặc định 60000)
//   HOST               địa chỉ bind (mặc định 127.0.0.1, xem server.js)
//
// Fail-closed: nếu chưa đặt khóa nào trong môi trường, mọi POST bị từ chối
// (503) ở mọi môi trường, gồm production — không có chế độ mở mặc định.

const crypto = require('crypto');

function configuredApiKeys(env = process.env) {
  const keys = [];
  for (const name of ['API_KEY', 'DEVICE_API_KEY', 'API_KEYS']) {
    const raw = env[name];
    if (!raw) continue;
    for (const part of String(raw).split(',')) {
      const key = part.trim();
      if (key) keys.push(key);
    }
  }
  return keys;
}

function timingSafeEqualString(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function isValidApiKey(presented, env = process.env) {
  if (!presented) return false;
  return configuredApiKeys(env).some((key) => timingSafeEqualString(presented, key));
}

// Middleware: yêu cầu header X-API-Key (hoặc Authorization: Bearer <key>).
function requireApiKey(req, res, next) {
  if (configuredApiKeys().length === 0) {
    return res.status(503).json({
      success: false,
      error: 'API key chưa được cấu hình trên máy chủ (đặt API_KEY trong biến môi trường)',
    });
  }
  const header = req.get ? req.get('x-api-key') : (req.headers && req.headers['x-api-key']);
  const auth = req.get ? req.get('authorization') : (req.headers && req.headers.authorization);
  const bearer = auth && /^Bearer\s+(.+)$/i.test(auth) ? auth.replace(/^Bearer\s+/i, '') : null;
  if (!isValidApiKey(header || bearer)) {
    return res.status(401).json({ success: false, error: 'Thiếu hoặc sai API key' });
  }
  return next();
}

const DEFAULT_CORS_ORIGINS = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5000',
  'http://127.0.0.1:5000',
];

function corsOrigins(env = process.env) {
  if (!env.CORS_ORIGINS) return DEFAULT_CORS_ORIGINS.slice();
  return String(env.CORS_ORIGINS).split(',').map((s) => s.trim()).filter(Boolean);
}

function isOriginAllowed(origin, env = process.env) {
  if (!origin) return true; // ESP32/Jetson/curl không gửi Origin
  return corsOrigins(env).includes(origin);
}

function corsOptions(env = process.env) {
  return {
    origin(origin, callback) {
      if (isOriginAllowed(origin, env)) return callback(null, true);
      return callback(new Error('Origin không nằm trong CORS allowlist'));
    },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'X-API-Key', 'Authorization'],
  };
}

// Rate-limit đơn giản trong bộ nhớ, theo IP, chỉ áp cho POST.
function createRateLimiter(options = {}) {
  const windowMs = options.windowMs || Number(process.env.RATE_LIMIT_WINDOW_MS) || 60_000;
  const max = options.max || Number(process.env.RATE_LIMIT_MAX) || 120;
  const hits = new Map();
  return function rateLimiter(req, res, next) {
    const now = Date.now();
    const id = req.ip || (req.socket && req.socket.remoteAddress) || 'unknown';
    const entry = hits.get(id);
    if (!entry || now - entry.start >= windowMs) {
      hits.set(id, { start: now, count: 1 });
      return next();
    }
    entry.count += 1;
    if (entry.count > max) {
      return res.status(429).json({ success: false, error: 'Quá nhiều request, thử lại sau' });
    }
    return next();
  };
}

function isFiniteNumber(value) {
  return typeof value === 'number' ? Number.isFinite(value)
    : (typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value)));
}

function inRange(value, min, max) {
  return isFiniteNumber(value) && Number(value) >= min && Number(value) <= max;
}

function badRequest(res, message) {
  return res.status(400).json({ success: false, error: message });
}

// Ngưỡng vật lý hợp lý cho cảm biến nhà nấm.
const TELEMETRY_RANGES = {
  temperature: [-40, 85],
  humidity: [0, 100],
  co2_ppm: [0, 10000],
  light_lux: [0, 200000],
  battery_pct: [0, 100],
};

function validateTelemetry(req, res, next) {
  const body = req.body || {};
  for (const field of ['temperature', 'humidity', 'co2_ppm', 'light_lux']) {
    const [min, max] = TELEMETRY_RANGES[field];
    if (!inRange(body[field], min, max)) {
      return badRequest(res, `${field} phải là số trong khoảng ${min}..${max}`);
    }
  }
  if (body.battery_pct !== undefined && body.battery_pct !== null
      && !inRange(body.battery_pct, ...TELEMETRY_RANGES.battery_pct)) {
    return badRequest(res, 'battery_pct phải là số trong khoảng 0..100');
  }
  if (body.device_id !== undefined && body.device_id !== null
      && !(Number.isInteger(Number(body.device_id)) && Number(body.device_id) > 0)) {
    return badRequest(res, 'device_id phải là số nguyên dương');
  }
  return next();
}

function validateServo(req, res, next) {
  const { angle } = req.body || {};
  if (!inRange(angle, 0, 180)) {
    return badRequest(res, 'angle phải là số trong khoảng 0..180');
  }
  req.body.angle = Number(angle);
  return next();
}

function validateLed(req, res, next) {
  const { led_index: ledIndex, status } = req.body || {};
  if (!(Number.isInteger(Number(ledIndex)) && Number(ledIndex) >= 1 && Number(ledIndex) <= 5)) {
    return badRequest(res, 'led_index phải là số nguyên trong khoảng 1..5');
  }
  if (!(typeof status === 'boolean' || status === 0 || status === 1)) {
    return badRequest(res, 'status phải là true/false');
  }
  req.body.led_index = Number(ledIndex);
  req.body.status = status === true || status === 1;
  return next();
}

function validateAiPayload(req, res, next) {
  const body = req.body || {};
  for (const field of ['confidence', 'confidence_pct', 'confidence_score']) {
    if (body[field] !== undefined && body[field] !== null && !inRange(body[field], 0, 100)) {
      return badRequest(res, `${field} phải là số trong khoảng 0..100`);
    }
  }
  for (const field of ['mushroom_size', 'disease_type', 'camera_source', 'image_url']) {
    if (body[field] !== undefined && body[field] !== null
        && (typeof body[field] !== 'string' || body[field].length > 512)) {
      return badRequest(res, `${field} phải là chuỗi tối đa 512 ký tự`);
    }
  }
  if (body.device_id !== undefined && body.device_id !== null
      && !(Number.isInteger(Number(body.device_id)) && Number(body.device_id) > 0)) {
    return badRequest(res, 'device_id phải là số nguyên dương');
  }
  return next();
}

// Lỗi 500 không lộ chi tiết nội bộ (error.message) ra client.
function sendServerError(res, message) {
  return res.status(500).json({ success: false, error: message || 'Lỗi máy chủ nội bộ' });
}

module.exports = {
  configuredApiKeys,
  isValidApiKey,
  requireApiKey,
  corsOrigins,
  isOriginAllowed,
  corsOptions,
  createRateLimiter,
  validateTelemetry,
  validateServo,
  validateLed,
  validateAiPayload,
  sendServerError,
  TELEMETRY_RANGES,
};
