'use client';

import React from 'react';
import { Thermometer, Droplets, Wind, Sun, Battery, BatteryCharging, AlertTriangle, CheckCircle } from 'lucide-react';

// ============================================================================
// CLIMATE WIDGET COMPONENT - BẢNG HIỂN THỊ REAL-TIME 4 CHỈ SỐ VI KHÍ HẬU
// Trực quan hóa dữ liệu từ cảm biến DHT11, MQ-135, BH1750
// ============================================================================
export default function ClimateWidget({ telemetry = {} }) {
  const {
    temperature = 27.5,
    humidity = 84.0,
    co2_ppm = 650,
    light_lux = 420,
    battery = 98
  } = telemetry;

  // Đánh giá trạng thái ngưỡng an toàn cho Nấm Vân Chi Đỏ
  const tempStatus = temperature > 31.0 ? 'HIGH' : temperature < 20.0 ? 'LOW' : 'OK';
  const humStatus = humidity < 80.0 ? 'LOW' : humidity > 95.0 ? 'HIGH' : 'OK';
  const co2Status = co2_ppm > 1000 ? 'DANGER' : co2_ppm > 800 ? 'WARNING' : 'OK';
  const lightStatus = light_lux < 300 ? 'LOW' : light_lux > 1000 ? 'HIGH' : 'OK';

  return (
    <div className="space-y-4">
      
      {/* KHỐI CẢNH BÁO TỔNG QUAN (NẾU CÓ THÔNG SỐ VƯỢT NGƯỠNG) */}
      {co2Status === 'DANGER' && (
        <div className="glass-panel p-3 bg-rose-950/40 border-rose-500/50 text-rose-200 flex items-center justify-between text-xs animate-pulse">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-rose-400" />
            <span className="font-semibold">
              ⚠️ Nồng độ CO2 vượt ngưỡng an toàn ({co2_ppm} PPM)! Hệ thống đã tự động mở Servo Cửa Gió 90°.
            </span>
          </div>
          <span className="px-2 py-0.5 bg-rose-900/80 rounded border border-rose-500/40 font-bold">CRITICAL</span>
        </div>
      )}

      {/* GRID 4 CHỈ SỐ VI KHÍ HẬU CHÍNH */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* 1. WIDGET NHIỆT ĐỘ (DHT11 - GPIO 4) */}
        <div className={`glass-panel p-5 relative overflow-hidden group transition duration-300 ${
          tempStatus === 'HIGH' ? 'border-amber-500/60 neon-glow-amber' : 'border-cyan-500/30'
        }`}>
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Thermometer className="w-6 h-6" />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
              tempStatus === 'OK' ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/30' : 'bg-amber-950/80 text-amber-400 border-amber-500/30'
            }`}>
              {tempStatus === 'OK' ? 'AN TOÀN' : 'CẢNH BÁO CAO'}
            </span>
          </div>
          <div className="mt-4">
            <p className="text-xs text-slate-400 font-medium">Nhiệt Độ Môi Trường (DHT11)</p>
            <div className="flex items-baseline space-x-2 mt-1">
              <span className="text-3xl font-extrabold tracking-tight font-['Outfit'] text-slate-100">
                {temperature.toFixed(1)}
              </span>
              <span className="text-sm font-semibold text-amber-400">°C</span>
            </div>
          </div>
          <div className="mt-3 w-full bg-slate-800/60 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-amber-500 to-rose-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (temperature / 50) * 100)}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-500 mt-1.5 flex justify-between">
            <span>GPIO 4 (1-Wire)</span>
            <span>Ngưỡng chuẩn: 24°C - 30°C</span>
          </p>
        </div>

        {/* 2. WIDGET ĐỘ ẨM (DHT11 - GPIO 4) */}
        <div className={`glass-panel p-5 relative overflow-hidden group transition duration-300 ${
          humStatus === 'LOW' ? 'border-amber-500/60' : 'border-cyan-500/30'
        }`}>
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Droplets className="w-6 h-6" />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
              humStatus === 'OK' ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/30' : 'bg-amber-950/80 text-amber-400 border-amber-500/30'
            }`}>
              {humStatus === 'OK' ? 'AN TOÀN' : 'CẦN PHUN SƯƠNG'}
            </span>
          </div>
          <div className="mt-4">
            <p className="text-xs text-slate-400 font-medium">Độ ẨM Không Khí (DHT11)</p>
            <div className="flex items-baseline space-x-2 mt-1">
              <span className="text-3xl font-extrabold tracking-tight font-['Outfit'] text-slate-100">
                {humidity.toFixed(1)}
              </span>
              <span className="text-sm font-semibold text-cyan-400">%RH</span>
            </div>
          </div>
          <div className="mt-3 w-full bg-slate-800/60 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, humidity)}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-500 mt-1.5 flex justify-between">
            <span>GPIO 4 (1-Wire)</span>
            <span>Ngưỡng chuẩn: 80% - 90%</span>
          </p>
        </div>

        {/* 3. WIDGET NỒNG ĐỘ CO2 (MQ-135 - GPIO 5 ADC) */}
        <div className={`glass-panel p-5 relative overflow-hidden group transition duration-300 ${
          co2Status === 'DANGER' ? 'border-rose-500/70 neon-glow-magenta' : 'border-cyan-500/30'
        }`}>
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <Wind className="w-6 h-6" />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
              co2Status === 'OK' ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/30' : 'bg-rose-950/80 text-rose-400 border-rose-500/40 animate-pulse'
            }`}>
              {co2Status === 'OK' ? 'THÔNG THOÁNG' : 'NGUY HIỂM'}
            </span>
          </div>
          <div className="mt-4">
            <p className="text-xs text-slate-400 font-medium">Nồng Độ Khí CO2 (MQ-135)</p>
            <div className="flex items-baseline space-x-2 mt-1">
              <span className="text-3xl font-extrabold tracking-tight font-['Outfit'] text-slate-100">
                {co2_ppm}
              </span>
              <span className="text-sm font-semibold text-rose-400">PPM</span>
            </div>
          </div>
          <div className="mt-3 w-full bg-slate-800/60 rounded-full h-1.5 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                co2Status === 'DANGER' ? 'bg-rose-500' : 'bg-gradient-to-r from-emerald-400 to-rose-400'
              }`}
              style={{ width: `${Math.min(100, (co2_ppm / 2000) * 100)}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-500 mt-1.5 flex justify-between">
            <span>GPIO 5 (ADC1_CH4)</span>
            <span>Mức xả gió: &gt; 1000 PPM</span>
          </p>
        </div>

        {/* 4. WIDGET ÁNH SÁNG (BH1750 - I2C GPIO 8/9) */}
        <div className={`glass-panel p-5 relative overflow-hidden group transition duration-300 ${
          lightStatus === 'LOW' ? 'border-amber-500/60' : 'border-cyan-500/30'
        }`}>
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Sun className="w-6 h-6" />
            </div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
              lightStatus === 'OK' ? 'bg-emerald-950/80 text-emerald-400 border-emerald-500/30' : 'bg-amber-950/80 text-amber-400 border-amber-500/30'
            }`}>
              {lightStatus === 'OK' ? 'ĐỦ SÁNG' : 'THIẾU SÁNG'}
            </span>
          </div>
          <div className="mt-4">
            <p className="text-xs text-slate-400 font-medium">Cường Độ Ánh Sáng (BH1750)</p>
            <div className="flex items-baseline space-x-2 mt-1">
              <span className="text-3xl font-extrabold tracking-tight font-['Outfit'] text-slate-100">
                {light_lux}
              </span>
              <span className="text-sm font-semibold text-emerald-400">Lux</span>
            </div>
          </div>
          <div className="mt-3 w-full bg-slate-800/60 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (light_lux / 2000) * 100)}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-500 mt-1.5 flex justify-between">
            <span>Bus I2C (0x23)</span>
            <span>Mức tối ưu: 300 - 600 Lux</span>
          </p>
        </div>

      </div>

      {/* DẢI THÔNG SỐ NGUỒN PIN PHẦN CỨNG IP2312 & LM2596HVS */}
      <div className="glass-panel p-3 bg-slate-950/60 flex items-center justify-between text-xs border-cyan-500/20">
        <div className="flex items-center space-x-2">
          <BatteryCharging className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-slate-300 font-medium">Nguồn Pin LiPo 1600mAh (Mạch IP2312 + LM2596HVS):</span>
          <span className="font-bold text-cyan-400">{battery}% (4.12V DC) - OK</span>
        </div>
        <div className="hidden sm:flex items-center space-x-3 text-[11px] text-slate-400">
          <span>OLED SSD1315: Active</span>
          <span>•</span>
          <span>Nguồn Cáp Type-C 5V/2A</span>
        </div>
      </div>

    </div>
  );
}
