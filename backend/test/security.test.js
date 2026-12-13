'use strict';

// Test hồi quy SEC-2026-12-14-380 — chạy: cd backend && npm test
// Chỉ nạp src/security.js (không cần MySQL/Firebase).

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

process.env.API_KEY = 'test-only-key-not-a-real-secret';
delete process.env.API_KEYS;
delete process.env.DEVICE_API_KEY;

const security = require('../src/security');

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; },
  };
}

function run(middleware, req) {
  const res = mockRes();
  let nextCalled = false;
  middleware(req, res, () => { nextCalled = true; });
  return { res, nextCalled };
}

function reqWith(headers = {}, body = {}) {
  return {
    headers,
    body,
    ip: '127.0.0.1',
    get(name) { return headers[name.toLowerCase()]; },
  };
}

test('POST không API key -> 401', () => {
  const { res, nextCalled } = run(security.requireApiKey, reqWith());
  assert.equal(res.statusCode, 401);
  assert.equal(nextCalled, false);
});

test('POST API key sai -> 401', () => {
  const { res, nextCalled } = run(
    security.requireApiKey, reqWith({ 'x-api-key': 'wrong-key' }));
  assert.equal(res.statusCode, 401);
  assert.equal(nextCalled, false);
});

test('POST API key đúng -> qua', () => {
  const { nextCalled } = run(
    security.requireApiKey, reqWith({ 'x-api-key': 'test-only-key-not-a-real-secret' }));
  assert.equal(nextCalled, true);
});

test('chưa cấu hình API key -> fail-closed 503', () => {
  const saved = process.env.API_KEY;
  delete process.env.API_KEY;
  try {
    const { res, nextCalled } = run(
      security.requireApiKey, reqWith({ 'x-api-key': 'anything' }));
    assert.equal(res.statusCode, 503);
    assert.equal(nextCalled, false);
  } finally {
    process.env.API_KEY = saved;
  }
});

test('led_index=99 -> 400, led_index=3 -> qua', () => {
  assert.equal(run(security.validateLed,
    reqWith({}, { led_index: 99, status: true })).res.statusCode, 400);
  assert.equal(run(security.validateLed,
    reqWith({}, { led_index: 0, status: true })).res.statusCode, 400);
  assert.equal(run(security.validateLed,
    reqWith({}, { led_index: 3, status: true })).nextCalled, true);
});

test('angle=9999 -> 400, angle=90 -> qua', () => {
  assert.equal(run(security.validateServo,
    reqWith({}, { angle: 9999 })).res.statusCode, 400);
  assert.equal(run(security.validateServo,
    reqWith({}, { angle: -1 })).res.statusCode, 400);
  assert.equal(run(security.validateServo,
    reqWith({}, { angle: 90 })).nextCalled, true);
});

test('telemetry ngoài ngưỡng -> 400, hợp lệ -> qua', () => {
  const ok = { temperature: 27.5, humidity: 84, co2_ppm: 650, light_lux: 420 };
  assert.equal(run(security.validateTelemetry, reqWith({}, ok)).nextCalled, true);
  assert.equal(run(security.validateTelemetry,
    reqWith({}, { ...ok, humidity: 500 })).res.statusCode, 400);
  assert.equal(run(security.validateTelemetry,
    reqWith({}, { ...ok, temperature: 'abc' })).res.statusCode, 400);
  assert.equal(run(security.validateTelemetry,
    reqWith({}, { temperature: 27 })).res.statusCode, 400);
});

test('CORS: origin lạ bị chặn, localhost được phép', () => {
  assert.equal(security.isOriginAllowed('https://evil.example.com'), false);
  assert.equal(security.isOriginAllowed('http://localhost:3000'), true);
  assert.equal(security.isOriginAllowed(undefined), true); // thiết bị không gửi Origin
  assert.equal(security.isOriginAllowed('https://dash.example.com',
    { CORS_ORIGINS: 'https://dash.example.com' }), true);
});

test('rate-limit: vượt trần -> 429', () => {
  const limiter = security.createRateLimiter({ max: 2, windowMs: 60_000 });
  assert.equal(run(limiter, reqWith()).nextCalled, true);
  assert.equal(run(limiter, reqWith()).nextCalled, true);
  assert.equal(run(limiter, reqWith()).res.statusCode, 429);
});

test('server.js gắn auth/validate cho mọi POST và không lộ error.message', () => {
  const server = fs.readFileSync(path.join(__dirname, '..', 'src', 'server.js'), 'utf8');
  for (const route of ['/api/telemetry', '/api/ai/growth', '/api/ai-detection',
    '/api/actuators/servo', '/api/actuators/led']) {
    const line = server.split('\n').find((l) => l.includes(`app.post('${route}'`));
    assert.ok(line, `thiếu route ${route}`);
    assert.ok(line.includes('requireApiKey'), `${route} thiếu requireApiKey`);
    assert.ok(line.includes('rateLimit'), `${route} thiếu rateLimit`);
  }
  assert.ok(!/error:\s*error\.message|error:\s*err\.message|error:\s*e\.message/.test(server),
    'server.js còn trả error.message ra client');
  assert.ok(server.includes('app.listen(PORT, HOST'), 'server.js chưa bind HOST theo môi trường');
  assert.ok(!server.includes('app.use(cors())'), 'CORS vẫn mở cho mọi origin');
});
