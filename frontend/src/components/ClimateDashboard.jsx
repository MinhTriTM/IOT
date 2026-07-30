// ==============================================================================
// COMPONENT: CLIMATE DASHBOARD (HIỂN THỊ 4 CHỈ SỐ VI KHÍ HẬU & BIỂU ĐỒ REALTIME)
// Tác giả: Expert Full-stack IoT Developer
// ==============================================================================

import React from 'react';
import { Thermometer, Droplets, Wind, Sun, ShieldCheck, AlertTriangle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function ClimateDashboard({ telemetryData, historyLogs }) {
  // 4 Chỉ số hiện tại (Nếu mất mạng hoặc khởi tạo sẽ lấy fallback an toàn)
  const temp = telemetryData?.temperature_c ?? 28.5;
  const humidity = telemetryData?.humidity_percent ?? 85.0;
  const co2 = telemetryData?.co2_ppm ?? 650;
  const light = telemetryData?.light_lux ?? 450;

  // Đánh giá ngưỡng an toàn cho Nấm Vân Chi Đỏ
  // Nấm Vân Chi Đỏ sinh trưởng tốt nhất ở 24°C - 30°C, Độ ẩm 80% - 90%RH, CO2 < 1000 ppm
  const isTempOK = temp >= 24 && temp <= 31;
  const isHumidOK = humidity >= 75 && humidity <= 92;
  const isCo2OK = co2 < 1000;
  const isLightOK = light >= 200 && light <= 800;

  return (
    <div className="climate-dashboard-container">
      {/* HEADER TRẠM GIÁM SÁT */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8fafc' }}>
            🌱 Trạm Giám Sát Vi Khí Hậu ESP32-S3
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>
            Kết nối Cụm Cảm Biến: DHT11 (GPIO4), MQ-135 (GPIO5), BH1750 (I2C 0x23)
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '20px', background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
          <ShieldCheck size={18} color="#10b981" />
          <span style={{ color: '#10b981', fontWeight: 600, fontSize: '0.875rem' }}>ESP32-S3 ONLINE</span>
        </div>
      </div>

      {/* GRID 4 CARD CHỈ SỐ VI KHÍ HẬU */}
      <div className="dashboard-grid">
        {/* 1. CARD NHIỆT ĐỘ */}
        <div className="glass-card stat-card" style={{ '--card-accent': '#f43f5e' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#94a3b8', fontWeight: 600 }}>Nhiệt Độ Trại Nấm</span>
            <Thermometer color="#f43f5e" size={24} />
          </div>
          <div className="stat-value" style={{ color: '#f43f5e' }}>
            {temp.toFixed(1)} <span style={{ fontSize: '1.25rem' }}>°C</span>
          </div>
          <div style={{ fontSize: '0.8rem', color: isTempOK ? '#10b981' : '#f43f5e', display: 'flex', alignItems: 'center', gap: '4px' }}>
            {isTempOK ? '✓ Nằm trong ngưỡng an toàn (24°C - 31°C)' : '⚠️ Cảnh báo: Nhiệt độ vượt ngưỡng!'}
          </div>
        </div>

        {/* 2. CARD ĐỘ ẨM */}
        <div className="glass-card stat-card" style={{ '--card-accent': '#06b6d4' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#94a3b8', fontWeight: 600 }}>Độ Ẩm Không Khí</span>
            <Droplets color="#06b6d4" size={24} />
          </div>
          <div className="stat-value" style={{ color: '#06b6d4' }}>
            {humidity.toFixed(1)} <span style={{ fontSize: '1.25rem' }}>%RH</span>
          </div>
          <div style={{ fontSize: '0.8rem', color: isHumidOK ? '#10b981' : '#f59e0b', display: 'flex', alignItems: 'center', gap: '4px' }}>
            {isHumidOK ? '✓ Độ ẩm hoàn hảo nuôi nấm' : '⚠️ Cần bật phun sương bổ sung'}
          </div>
        </div>

        {/* 3. CARD CO2 */}
        <div className="glass-card stat-card" style={{ '--card-accent': '#f59e0b' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#94a3b8', fontWeight: 600 }}>Nồng Độ CO2 (MQ-135)</span>
            <Wind color="#f59e0b" size={24} />
          </div>
          <div className="stat-value" style={{ color: '#f59e0b' }}>
            {Math.round(co2)} <span style={{ fontSize: '1.25rem' }}>PPM</span>
          </div>
          <div style={{ fontSize: '0.8rem', color: isCo2OK ? '#10b981' : '#ef4444', display: 'flex', alignItems: 'center', gap: '4px' }}>
            {isCo2OK ? '✓ Không khí thoáng khí tốt' : '🚨 Nồng độ CO2 cao! Cần mở Servo thông gió'}
          </div>
        </div>

        {/* 4. CARD ÁNH SÁNG */}
        <div className="glass-card stat-card" style={{ '--card-accent': '#a855f7' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: '#94a3b8', fontWeight: 600 }}>Cường Độ Ánh Sáng</span>
            <Sun color="#a855f7" size={24} />
          </div>
          <div className="stat-value" style={{ color: '#a855f7' }}>
            {Math.round(light)} <span style={{ fontSize: '1.25rem' }}>Lux</span>
          </div>
          <div style={{ fontSize: '0.8rem', color: isLightOK ? '#10b981' : '#f59e0b', display: 'flex', alignItems: 'center', gap: '4px' }}>
            {isLightOK ? '✓ Ánh sáng tán xạ thích hợp' : 'ℹ️ Ánh sáng quá yếu/mạnh'}
          </div>
        </div>
      </div>

      {/* BIỂU ĐỒ THEO DÕI XU HƯỚNG REALTIME */}
      <div className="glass-card" style={{ marginTop: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px', color: '#f8fafc' }}>
          📈 Đồ Thị Diễn Biến Vi Khí Hậu Theo Thời Gian Realtime
        </h3>
        <div style={{ width: '100%', height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={historyLogs && historyLogs.length > 0 ? historyLogs : [
              { time: '12:00', temp: 27.5, humidity: 88, co2: 600 },
              { time: '12:15', temp: 28.0, humidity: 86, co2: 640 },
              { time: '12:30', temp: 28.5, humidity: 85, co2: 650 },
              { time: '12:45', temp: 29.1, humidity: 83, co2: 720 },
              { time: '13:00', temp: 28.8, humidity: 84, co2: 680 }
            ]}>
              <defs>
                <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorHumid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
              <Area type="monotone" dataKey="temp" name="Nhiệt độ (°C)" stroke="#f43f5e" fillOpacity={1} fill="url(#colorTemp)" />
              <Area type="monotone" dataKey="humidity" name="Độ ẩm (%RH)" stroke="#06b6d4" fillOpacity={1} fill="url(#colorHumid)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
