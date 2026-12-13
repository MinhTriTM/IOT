const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { dbPool, executeQuery } = require('../config/db');
const { rtdb } = require('../config/firebase');
const {
  requireApiKey, corsOptions, createRateLimiter,
  validateTelemetry, validateServo, validateLed, validateAiPayload,
} = require('./security');

const app = express();
const PORT = process.env.PORT || 5000;
// SEC-380: mặc định chỉ bind localhost; đặt HOST=0.0.0.0 khi thật sự cần LAN
// (khi đó bắt buộc đã đặt API_KEY và CORS_ORIGINS).
const HOST = process.env.HOST || '127.0.0.1';
const rateLimit = createRateLimiter();

app.use(cors(corsOptions())); // allowlist qua CORS_ORIGINS
app.use(express.json({ limit: '16kb' }));

// Phục vụ static file cho frontend dashboard
app.use(express.static(path.join(__dirname, '../../frontend/public')));

// ============================================================================
// CACHE DỮ LIỆU CẢM BIẾN MỚI NHẤT TRONG RAM (Phản hồi nhanh cho Dashboard)
// ============================================================================
let latestTelemetry = {
  temperature: null,
  humidity: null,
  co2_ppm: null,
  light_lux: null,
  battery_pct: 98.5,
  timestamp: null,
  source: 'waiting_for_esp32'
};

// ============================================================================
// HELPER TRA CỨU DEVICE ID HỢP LỆ TRÁNH LỖI FOREIGN KEY
// ============================================================================
async function getValidDeviceId(targetId = 1) {
  try {
    const rows = await executeQuery('SELECT device_id FROM devices ORDER BY device_id ASC LIMIT 1');
    if (rows && rows.length > 0) {
      return rows[0].device_id;
    }
  } catch (e) {
    console.warn('[DB Warning] Chưa có bảng devices:', e.message);
  }
  return targetId;
}

// 1. GET /api/gardens - LẤY DANH SÁCH VƯỜN NẤM VÂN CHI ĐỎ
app.get('/api/gardens', async (req, res) => {
  try {
    const rows = await executeQuery('SELECT * FROM farms');
    if (!rows || rows.length === 0) {
      return res.json([
        {
          garden_id: 1,
          name: "Trang Trại Nấm Vân Chi Đỏ Công Nghệ Cao - Khu A",
          location: "Khu Công Nghệ Cao Hòa Lạc, Thạch Thất, Hà Nội",
          area_sqm: 500,
          mushroom_type: "Nấm Vân Chi Đỏ (Ganoderma lucidum)",
          status: "ACTIVE"
        }
      ]);
    }
    return res.json(rows);
  } catch (error) {
    console.error('[API Error]:', error);
    return res.status(500).json({ error: 'Lỗi truy xuất danh sách vườn nấm' });
  }
});

// 2. POST /api/telemetry - GỬI VI KHÍ HẬU TỪ ESP32-S3 MASTER NODE
app.post('/api/telemetry', requireApiKey, rateLimit, validateTelemetry, async (req, res) => {
  try {
    const { temperature, humidity, co2_ppm, light_lux, battery_pct, device_id } = req.body;
    const validDeviceId = await getValidDeviceId(device_id || 1);

    // Cập nhật cache RAM ngay lập tức (Dashboard GET sẽ nhận data 0ms delay)
    latestTelemetry = {
      temperature: parseFloat(temperature),
      humidity: parseFloat(humidity),
      co2_ppm: parseInt(co2_ppm),
      light_lux: parseInt(light_lux),
      battery_pct: battery_pct || 98.5,
      timestamp: Date.now(),
      source: 'esp32_s3_live'
    };
    console.log(`[LIVE DATA] Temp=${temperature}°C | Hum=${humidity}% | CO2=${co2_ppm}ppm | Light=${light_lux}Lux`);

    // 1. Lưu vào MySQL XAMPP
    const sql = `INSERT INTO telemetry_logs (device_id, temperature, humidity, co2_ppm, light_lux, battery_pct, created_at) 
                 VALUES (?, ?, ?, ?, ?, ?, NOW())`;
    await executeQuery(sql, [validDeviceId, temperature, humidity, co2_ppm, light_lux, battery_pct || 98.5]);

    // 2. Đồng bộ thời gian thực 0ms với Firebase Realtime Database
    if (rtdb && typeof rtdb.ref === 'function') {
      rtdb.ref('telemetry/latest').set({
        temperature,
        humidity,
        co2_ppm,
        light_lux,
        battery: battery_pct || 98.5,
        timestamp: Date.now()
      });
    }

    return res.json({ success: true, message: 'Đã cập nhật Telemetry thành công' });
  } catch (error) {
    console.error('[Telemetry Error]:', error);
    return res.status(500).json({ success: false, message: 'Lỗi ghi nhận Telemetry' });
  }
});

// 2b. GET /api/telemetry/latest - LẤY DỮ LIỆU CẢM BIẾN MỚI NHẤT (Dashboard fetch)
app.get('/api/telemetry/latest', async (req, res) => {
  try {
    // Ưu tiên trả cache RAM (nhanh nhất)
    if (latestTelemetry.timestamp) {
      return res.json(latestTelemetry);
    }

    // Fallback: đọc từ MySQL nếu cache chưa có
    try {
      const sql = `SELECT * FROM telemetry_logs ORDER BY created_at DESC LIMIT 1`;
      const rows = await executeQuery(sql);
      if (rows.length > 0) {
        const d = rows[0];
        return res.json({
          temperature: d.temperature, humidity: d.humidity, co2_ppm: d.co2_ppm,
          light_lux: d.light_lux, battery_pct: d.battery_pct, 
          timestamp: new Date(d.created_at).getTime(), source: 'mysql_db'
        });
      } else {
        res.status(404).json({ error: 'No data found' });
      }
    } catch (err) {
      res.status(500).json({ error: 'Lỗi máy chủ nội bộ' });
    }
  } catch (error) {
    return res.json(latestTelemetry); // Trả cache dù lỗi DB
  }
});

// 2c. GET /api/telemetry/history - LẤY DỮ LIỆU LỊCH SỬ (1h, 6h, 1d, 1m, 6m, 1y, all)
app.get('/api/telemetry/history', async (req, res) => {
  try {
    const range = req.query.range || '1h';
    let interval = '1 HOUR';
    let div = 60; // gom nhóm theo giây (mặc định 60s = 1 phút)

    if (range === '1h') { interval = '1 HOUR'; div = 60; }
    else if (range === '6h') { interval = '6 HOUR'; div = 360; }
    else if (range === '1d') { interval = '1 DAY'; div = 1440; } // 24 phút/điểm
    else if (range === '1m') { interval = '1 MONTH'; div = 43200; } // 12 giờ/điểm
    else if (range === '6m') { interval = '6 MONTH'; div = 259200; } // 3 ngày/điểm
    else if (range === '1y') { interval = '1 YEAR'; div = 518400; } // 6 ngày/điểm
    else if (range === 'all') { interval = '100 YEAR'; div = 2592000; } // 30 ngày/điểm

    const sql = `
      SELECT 
          AVG(temperature) as temp, 
          AVG(humidity) as hum, 
          AVG(co2_ppm) as co2, 
          AVG(light_lux) as lux, 
          MIN(created_at) as created_at 
      FROM telemetry_logs 
      WHERE created_at >= NOW() - INTERVAL ${interval}
      GROUP BY UNIX_TIMESTAMP(created_at) DIV ${div} 
      ORDER BY created_at ASC
    `;
    const rows = await executeQuery(sql);
    res.json(rows);
  } catch (err) {
    console.error('Error fetching history:', err);
    res.status(500).json({ error: 'Lỗi máy chủ nội bộ' });
  }
});

// 2d. POST /api/ai/growth - LOG KẾT QUẢ AI PHÂN TÍCH KÍCH THƯỚC NẤM (OLLAMA VISION)
app.post('/api/ai/growth', requireApiKey, rateLimit, validateAiPayload, async (req, res) => {
  try {
    const { device_id, mushroom_size, confidence, image_url } = req.body;
    const validDeviceId = await getValidDeviceId(device_id || 2);

    const sql = `INSERT INTO ai_growth_logs (device_id, mushroom_size, confidence, image_url, created_at) 
                 VALUES (?, ?, ?, ?, NOW())`;
    await executeQuery(sql, [validDeviceId, mushroom_size, confidence, image_url || '']);

    // Đồng bộ Firebase
    if (rtdb && typeof rtdb.ref === 'function') {
      rtdb.ref('telemetry/ai_growth').set({
        mushroom_size,
        confidence,
        timestamp: Date.now()
      });
      
      // Tích hợp Decision Engine: Nếu nấm lớn -> bật còi báo thu hoạch
      if (mushroom_size && mushroom_size.toLowerCase() === 'large') {
        latestControl.harvest_alert = true;
        rtdb.ref('actuators/harvest_alert').set(true);
      }
    }

    return res.json({ success: true, message: 'Đã lưu kết quả AI Growth' });
  } catch (error) {
    console.error('[AI Growth Error]:', error);
    return res.status(500).json({ success: false });
  }
});

// 2e. GET /api/ai/latest - LẤY KẾT QUẢ AI MỚI NHẤT
app.get('/api/ai/latest', async (req, res) => {
  try {
    const sql = `SELECT * FROM ai_growth_logs ORDER BY created_at DESC LIMIT 1`;
    const rows = await executeQuery(sql);
    if (rows.length > 0) {
      res.json(rows[0]);
    } else {
      res.status(404).json({ error: 'No data' });
    }
  } catch (e) {
    res.status(500).json({ error: 'Lỗi máy chủ nội bộ' });
  }
});

// 3. POST /api/ai-detection - LOG CẢNH BÁO MỐC NẤM TỪ JETSON ORIN NANO AI
app.post('/api/ai-detection', requireApiKey, rateLimit, validateAiPayload, async (req, res) => {
  try {
    const { disease_type, confidence_pct, confidence_score, bounding_box, camera_source, device_id } = req.body;
    const validDeviceId = await getValidDeviceId(device_id || 2);
    const score = confidence_score || confidence_pct || 96.5;

    const sql = `INSERT INTO ai_inference_logs (device_id, disease_type, confidence_score, bounding_box, camera_source, created_at) 
                 VALUES (?, ?, ?, ?, ?, NOW())`;
    const result = await executeQuery(sql, [
      validDeviceId, 
      disease_type || 'TRICHODERMA_GREEN_MOLD', 
      score, 
      JSON.stringify(bounding_box || {}), 
      camera_source || 'Waveshare IMX219 (160° FOV)'
    ]);

    // Đồng bộ tức thì lên Firebase Realtime Database
    if (rtdb && typeof rtdb.ref === 'function') {
      rtdb.ref('ai_alerts/latest').set({
        disease_type,
        confidence_score: score,
        camera_source,
        timestamp: Date.now()
      });
    }

    return res.json({ 
      success: true, 
      message: 'Đã lưu log bệnh lý nấm vào MySQL XAMPP và phát cảnh báo Realtime Firebase', 
      inference_id: result ? result.insertId : 1 
    });
  } catch (error) {
    console.error('[AI Detection Error]:', error);
    return res.status(500).json({ success: false, message: 'Lỗi đồng bộ hệ thống AI Detection' });
  }
});

// Cache trạng thái điều khiển (Manual Control)
let latestControl = {
  led_1: -1, // -1 nghĩa là Auto
  led_2: -1,
  led_3: -1,
  led_4: -1,
  servo_angle: -1
};

// 4. POST /api/actuators/servo - ĐIỀU KHIỂN ĐỘNG CƠ SERVO SG90
app.post('/api/actuators/servo', requireApiKey, rateLimit, validateServo, async (req, res) => {
  try {
    const { angle } = req.body;
    latestControl.servo_angle = angle;
    
    if (rtdb && typeof rtdb.ref === 'function') {
      rtdb.ref('actuators/servo_angle').set(angle);
    }
    return res.json({ success: true, message: `Đã gửi lệnh chỉnh góc Servo SG90 thành ${angle}°` });
  } catch (error) {
    return res.status(500).json({ success: false });
  }
});

// 5. POST /api/actuators/led - ĐIỀU KHIỂN 5-LED CONSOLE RELAY
app.post('/api/actuators/led', requireApiKey, rateLimit, validateLed, async (req, res) => {
  try {
    const { led_index, status } = req.body; // status: true/false
    latestControl[`led_${led_index}`] = status ? 1 : 0;
    
    if (rtdb && typeof rtdb.ref === 'function') {
      rtdb.ref(`actuators/led_${led_index}`).set(status);
    }
    return res.json({ success: true, message: `Đã gửi lệnh ${status ? 'BẬT' : 'TẮT'} LED ${led_index}` });
  } catch (error) {
    return res.status(500).json({ success: false });
  }
});

// 6. GET /api/actuators/latest - ESP32 FETCH ĐỂ ĐIỀU KHIỂN NGƯỢC
app.get('/api/actuators/latest', (req, res) => {
  res.json(latestControl);
});


// Khởi chạy Express Server
app.listen(PORT, HOST, () => {
  console.log(`\n=============================================================`);
  console.log(` 🚀 BTL_IOT BACKEND SERVER STARTED ON ${HOST}:${PORT}`);
  console.log(` 👉 RESTful APIs: http://localhost:${PORT}/api/gardens`);
  console.log(` 👉 Realtime Sync: Firebase Realtime Database Active`);
  console.log(`=============================================================\n`);
});
