'use client';

import React, { useState } from 'react';
import { LineChart, BarChart2, Tv, Maximize2, Minimize2, Thermometer, Droplets, Wind, Sun, BatteryCharging, Compass, ShieldCheck } from 'lucide-react';

// ============================================================================
// CLIMATE ANALYTICS COMPONENT - PHÂN HỆ 5: GIÁM SÁT VI KHÍ HẬU & KIOSK MODE (7 CHỨC NĂNG)
// ============================================================================
export default function ClimateAnalytics({ telemetry = {} }) {
  const [isKioskMode, setIsKioskMode] = useState(false);

  // Dữ liệu mô phỏng biểu đồ đường vi khí hậu 24h
  const hourlyData = [
    { time: '00:00', temp: 24.2, hum: 88, co2: 520, light: 0 },
    { time: '04:00', temp: 23.8, hum: 90, co2: 480, light: 50 },
    { time: '08:00', temp: 26.5, hum: 85, co2: 650, light: 420 },
    { time: '12:00', temp: 29.8, hum: 81, co2: 890, light: 950 },
    { time: '16:00', temp: 28.1, hum: 83, co2: 720, light: 610 },
    { time: '20:00', temp: 25.4, hum: 87, co2: 580, light: 100 }
  ];

  return (
    <div className={`glass-panel p-6 border-cyan-500/30 space-y-6 ${isKioskMode ? 'fixed inset-0 z-50 bg-[#080c14] overflow-y-auto rounded-none' : ''}`}>
      
      {/* HEADER PHÂN HỆ 5 & CÔNG TẮC KIOSK MODE */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <BarChart2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 font-['Outfit'] flex items-center space-x-2">
              <span>PHÂN HỆ 5: GIÁM SÁT VI KHÍ HẬU & PHÂN TÍCH TƯƠNG QUAN (7 CHỨC NĂNG)</span>
            </h2>
            <p className="text-xs text-slate-400">
              Biểu đồ tương quan Nhiệt-Ẩm, CO2, Ánh sáng, Chế độ Kiosk Fullscreen hiển thị TV/LCD tại Trang Trại
            </p>
          </div>
        </div>

        {/* Nút bật Chế độ Kiosk Kỹ Thuật Số */}
        <button
          onClick={() => setIsKioskMode(!isKioskMode)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            isKioskMode 
              ? 'bg-rose-950 text-rose-300 border border-rose-500/40' 
              : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md shadow-cyan-500/20'
          }`}
        >
          <Tv className="w-4 h-4" />
          <span>{isKioskMode ? 'THOÁT KIOSK FULLSCREEN' : '📺 CHẾ ĐỘ KIOSK TV/LCD'}</span>
        </button>
      </div>

      {/* DẢI THÔNG SỐ TRUNG BÌNH CẢ VƯỜN & TRẠNG THÁI NGOẠI VI */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-xs">
          <span className="text-slate-400 block mb-1">Nhiệt độ - Độ ẩm Trung Bình Cả Vườn:</span>
          <span className="text-lg font-extrabold text-cyan-300 font-['Outfit']">27.2°C • 84.5% RH</span>
          <p className="text-[10px] text-slate-500 mt-1">Tổng hợp từ 4 Node Cảm biến ESP32-S3</p>
        </div>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-xs">
          <span className="text-slate-400 block mb-1">Chỉ báo Trạng thái Ngoại Vi:</span>
          <div className="flex items-center space-x-2 font-mono text-cyan-400 font-bold">
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>Servo SG90: 45° (Đang Mở Hé)</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1">OLED SSD1315: Active • Pin LiPo: 98.5% (IP2312)</p>
        </div>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-xs flex items-center justify-between">
          <div>
            <span className="text-slate-400 block">Đánh giá Vùng An Toàn Nấm:</span>
            <span className="text-emerald-400 font-bold text-sm">🟢 VÙNG AN TOÀN TỐI ƯU</span>
          </div>
          <ShieldCheck className="w-8 h-8 text-emerald-400 opacity-80" />
        </div>

      </div>

      {/* BIỂU ĐỒ ĐƯỜNG TRỰC QUAN HÓA (LINE CHART CYBERPUNK) */}
      <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-3">
        <div className="flex justify-between items-center pb-2 border-b border-slate-800">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
            Biểu Đồ Đường Chuỗi Thời Gian 24H (Line Charts Telemetry Logs)
          </h3>
          <span className="text-[10px] text-slate-500 font-mono">Tự động lưu log 5 phút/lần vào MySQL XAMPP</span>
        </div>

        {/* Giả lập đường đồ họa Neon Glow bằng SVG */}
        <div className="h-44 w-full bg-slate-950 rounded-xl p-4 flex flex-col justify-between border border-cyan-500/20 relative overflow-hidden">
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>30°C / 90%</span>
            <span>25°C / 80%</span>
            <span>20°C / 70%</span>
          </div>

          {/* SVG Polyline Biểu đồ tương quan */}
          <svg class="w-full h-24 overflow-visible">
            <polyline
              fill="none"
              stroke="#00f2fe"
              stroke-width="3"
              points="0,60 100,70 200,40 300,10 400,30 500,50"
            />
            <polyline
              fill="none"
              stroke="#ff007f"
              stroke-width="2"
              stroke-dasharray="4"
              points="0,30 100,20 200,50 300,80 400,60 500,40"
            />
          </svg>

          <div className="flex justify-between text-[11px] text-slate-400 font-mono border-t border-slate-800/80 pt-1">
            {hourlyData.map((d, i) => (
              <span key={i}>{d.time}</span>
            ))}
          </div>
        </div>
        
        <div className="flex space-x-4 text-xs font-mono pt-1">
          <span className="text-cyan-400 flex items-center space-x-1">
            <span className="w-2.5 h-2.5 bg-cyan-400 rounded-full inline-block"></span>
            <span>Nhiệt Độ (°C)</span>
          </span>
          <span className="text-pink-500 flex items-center space-x-1">
            <span className="w-2.5 h-2.5 bg-pink-500 rounded-full inline-block"></span>
            <span>Độ Ẩm (%RH)</span>
          </span>
        </div>
      </div>

    </div>
  );
}
