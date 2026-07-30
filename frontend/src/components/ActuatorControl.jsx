'use client';

import React, { useState } from 'react';
import { Sliders, ToggleLeft, ToggleRight, Lightbulb, Fan, ShieldCheck, Power, Compass } from 'lucide-react';

// ============================================================================
// ACTUATOR CONTROL COMPONENT - BẢNG ĐIỀU KHIỂN THƯỜNG TRỰC CHẤP HÀNH
// Điều khiển Servo SG90 (GPIO 14) & 5 Bóng LED Console (GPIO 15-19)
// ============================================================================
export default function ActuatorControl({ onServoChange, onLedToggle }) {
  const [controlMode, setControlMode] = useState('AUTO'); // 'AUTO' hoặc 'MANUAL'
  const [servoAngle, setServoAngle] = useState(45); // Góc mặc định 45 độ
  
  // Trạng thái 5 bóng LED Console (GPIO 15-19)
  const [leds, setLeds] = useState({
    led1_hum: false,   // GPIO 15: Xanh Dương (Phun sương)
    led2_co2: false,   // GPIO 16: Đỏ (Cảnh báo CO2)
    led3_light: true,  // GPIO 17: Trắng (Chiếu sáng)
    led4_temp: false,  // GPIO 18: Vàng (Quạt mát)
    led5_safe: true    // GPIO 19: Xanh Lá (Môi trường Safe OK)
  });

  // Xử lý thay đổi góc Slider Servo
  const handleSliderChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setServoAngle(val);
    if (onServoChange) onServoChange(val);
  };

  // Xử lý bật tắt công tắc LED
  const handleLedToggle = (key) => {
    if (controlMode === 'AUTO') return; // Không cho can thiệp nếu đang ở Auto Mode
    const updated = { ...leds, [key]: !leds[key] };
    setLeds(updated);
    if (onLedToggle) onLedToggle(key, updated[key]);
  };

  return (
    <div className="glass-panel p-6 border-cyan-500/30">
      
      {/* TỰA ĐỀ & CHUYỂN ĐỔI CHẾ ĐỘ AUTO / MANUAL */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 font-['Outfit'] flex items-center space-x-2">
              <span>BẢNG ĐIỀU KHIỂN THIẾT BỊ CHẤP HÀNH</span>
            </h2>
            <p className="text-xs text-slate-400">
              Điều khiển Động cơ Servo SG90 & Cụm 5 LED Console (ESP32-S3 GPIO 14-19)
            </p>
          </div>
        </div>

        {/* Nút Chuyển đổi Auto/Manual */}
        <div className="flex items-center space-x-2 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
          <span className="text-xs text-slate-400 font-medium px-2">Chế độ:</span>
          <button
            onClick={() => setControlMode(controlMode === 'AUTO' ? 'MANUAL' : 'AUTO')}
            className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all duration-200 ${
              controlMode === 'AUTO'
                ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 shadow-md shadow-amber-500/20'
            }`}
          >
            {controlMode === 'AUTO' ? (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>TỰ ĐỘNG (AUTO)</span>
              </>
            ) : (
              <>
                <Power className="w-4 h-4" />
                <span>THỦ CÔNG (MANUAL)</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        
        {/* KHỐI 1: SLIDER ĐIỀU KHIỂN SERVO SG90 CỬA GIÓ (GPIO 14) */}
        <div className="lg:col-span-5 bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300 flex items-center space-x-1.5">
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>ĐỘNG CƠ SERVO SG90 - CỬA GIÓ</span>
              </span>
              <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">
                GPIO 14 (PWM)
              </span>
            </div>

            <div className="mt-4 text-center">
              <span className="text-4xl font-extrabold text-slate-100 font-['Outfit']">
                {servoAngle}°
              </span>
              <p className="text-[11px] text-slate-400 mt-1">
                {servoAngle === 0 ? '🔒 Đóng kín hoàn toàn' : servoAngle >= 90 ? '🌪️ Mở tối đa thông thoáng' : '🌬️ Mở hé thông gió'}
              </p>
            </div>

            {/* Thanh kéo Slider góc Servo */}
            <div className="mt-6 space-y-2">
              <input
                type="range"
                min="0"
                max="180"
                step="5"
                value={servoAngle}
                onChange={handleSliderChange}
                disabled={controlMode === 'AUTO'}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0° (Đóng)</span>
                <span>90° (Chuẩn)</span>
                <span>180° (Mở Hết)</span>
              </div>
            </div>
          </div>

          <div className="mt-4 p-2.5 bg-slate-950/80 rounded-lg border border-slate-800 text-[11px] text-slate-400">
            {controlMode === 'AUTO' 
              ? '💡 Tự động chỉnh góc quay dựa trên nồng độ CO2 cảm biến MQ-135.' 
              : '🖐️ Bạn đang can thiệp thủ công thanh kéo Slider Servo.'}
          </div>
        </div>

        {/* KHỐI 2: CỤM 5 BÓNG LED CONSOLE CHẤP HÀNH (GPIO 15 - 19) */}
        <div className="lg:col-span-7 bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center justify-between">
            <span>Cụm 5 Đèn LED Console Chấp Hành</span>
            <span className="text-[10px] text-slate-500 font-normal">Điện trở 220Ω bảo vệ</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            
            {/* LED 1: Xanh Dương (GPIO 15) */}
            <div className={`p-3 rounded-lg border flex items-center justify-between transition ${
              leds.led1_hum ? 'bg-blue-950/40 border-blue-500/60 neon-glow-cyan' : 'bg-slate-950/40 border-slate-800'
            }`}>
              <div className="flex items-center space-x-2.5">
                <div className={`w-3 h-3 rounded-full ${leds.led1_hum ? 'bg-blue-400 animate-ping' : 'bg-slate-700'}`} />
                <div>
                  <p className="text-xs font-bold text-slate-200">🔵 LED 1: Phun Sương</p>
                  <p className="text-[10px] text-slate-400">GPIO 15 (Độ ẩm &lt; 80%)</p>
                </div>
              </div>
              <button 
                onClick={() => handleLedToggle('led1_hum')}
                disabled={controlMode === 'AUTO'}
                className={`px-2.5 py-1 text-[11px] font-bold rounded ${
                  leds.led1_hum ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {leds.led1_hum ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* LED 2: Đỏ (GPIO 16) */}
            <div className={`p-3 rounded-lg border flex items-center justify-between transition ${
              leds.led2_co2 ? 'bg-rose-950/40 border-rose-500/60 neon-glow-magenta' : 'bg-slate-950/40 border-slate-800'
            }`}>
              <div className="flex items-center space-x-2.5">
                <div className={`w-3 h-3 rounded-full ${leds.led2_co2 ? 'bg-rose-500 animate-ping' : 'bg-slate-700'}`} />
                <div>
                  <p className="text-xs font-bold text-slate-200">🔴 LED 2: Cảnh Báo CO2</p>
                  <p className="text-[10px] text-slate-400">GPIO 16 (CO2 &gt; 1000ppm)</p>
                </div>
              </div>
              <button 
                onClick={() => handleLedToggle('led2_co2')}
                disabled={controlMode === 'AUTO'}
                className={`px-2.5 py-1 text-[11px] font-bold rounded ${
                  leds.led2_co2 ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {leds.led2_co2 ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* LED 3: Trắng (GPIO 17) */}
            <div className={`p-3 rounded-lg border flex items-center justify-between transition ${
              leds.led3_light ? 'bg-slate-800/80 border-slate-400/60' : 'bg-slate-950/40 border-slate-800'
            }`}>
              <div className="flex items-center space-x-2.5">
                <div className={`w-3 h-3 rounded-full ${leds.led3_light ? 'bg-white shadow-lg shadow-white' : 'bg-slate-700'}`} />
                <div>
                  <p className="text-xs font-bold text-slate-200">⚪ LED 3: Chiếu Sáng</p>
                  <p className="text-[10px] text-slate-400">GPIO 17 (Ánh sáng &lt; 400Lux)</p>
                </div>
              </div>
              <button 
                onClick={() => handleLedToggle('led3_light')}
                disabled={controlMode === 'AUTO'}
                className={`px-2.5 py-1 text-[11px] font-bold rounded ${
                  leds.led3_light ? 'bg-white text-black' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {leds.led3_light ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* LED 4: Vàng (GPIO 18) */}
            <div className={`p-3 rounded-lg border flex items-center justify-between transition ${
              leds.led4_temp ? 'bg-amber-950/40 border-amber-500/60' : 'bg-slate-950/40 border-slate-800'
            }`}>
              <div className="flex items-center space-x-2.5">
                <div className={`w-3 h-3 rounded-full ${leds.led4_temp ? 'bg-amber-400 animate-ping' : 'bg-slate-700'}`} />
                <div>
                  <p className="text-xs font-bold text-slate-200">🟡 LED 4: Quạt Làm Mát</p>
                  <p className="text-[10px] text-slate-400">GPIO 18 (Nhiệt độ &gt; 31°C)</p>
                </div>
              </div>
              <button 
                onClick={() => handleLedToggle('led4_temp')}
                disabled={controlMode === 'AUTO'}
                className={`px-2.5 py-1 text-[11px] font-bold rounded ${
                  leds.led4_temp ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {leds.led4_temp ? 'ON' : 'OFF'}
              </button>
            </div>

          </div>

          {/* LED 5: SAFE OK (GPIO 19) */}
          <div className="mt-3 p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/40 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <div>
                <p className="text-xs font-bold text-emerald-300">🟢 LED 5: Môi Trường An Toàn (Safe Status)</p>
                <p className="text-[10px] text-slate-400">GPIO 19 - Sáng xanh khi 4 chỉ số ở ngưỡng tối ưu</p>
              </div>
            </div>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-900/80 text-emerald-300 border border-emerald-500/40 rounded">
              SYSTEM OK
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
