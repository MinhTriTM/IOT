'use client';
import { useState } from 'react';
import { Camera, Fan, CloudRain, Snowflake, Lightbulb, Zap, Activity, AlertOctagon, Info, Plus } from 'lucide-react';

export default function FarmDetail({ params }) {
  const [actuators, setActuators] = useState({
    fan: false, mist: true, ac: false, light: true, uv: false
  });

  const toggleDevice = (device) => {
    setActuators(prev => ({ ...prev, [device]: !prev[device] }));
  };

  return (
    <div className="space-y-6">
      {/* Hồ sơ vườn */}
      <div className="glass-panel p-5 border-cyan-500/30 flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
            Nhà Nấm Vân Chi {params.id}
          </h1>
          <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-400">
            <span className="flex items-center"><Info className="w-4 h-4 mr-1"/> Diện tích: 120m²</span>
            <span className="flex items-center"><Activity className="w-4 h-4 mr-1"/> Loại: Nấm Vân Chi Đỏ</span>
            <span className="flex items-center"><AlertOctagon className="w-4 h-4 mr-1"/> Tuổi vụ: Ngày 45/90</span>
          </div>
        </div>
        <button className="mt-4 md:mt-0 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-cyan-500/30 rounded-xl transition-colors font-semibold shadow-[0_0_10px_rgba(0,242,254,0.1)]">
          <Camera className="w-5 h-5 inline mr-2" />
          Xem Camera Jetson AI
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CỘT 1: THÔNG SỐ & PHÔI */}
        <div className="space-y-6">
          <div className="glass-panel p-5 border-emerald-500/20">
            <h3 className="font-bold text-emerald-400 mb-4 font-['Outfit']">THÔNG SỐ REALTIME</h3>
            <div className="space-y-4">
              <div className="bg-[#080c14] p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400 text-sm">Nhiệt độ</span>
                <span className="text-2xl font-bold text-cyan-400">27.5°C</span>
              </div>
              <div className="bg-[#080c14] p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400 text-sm">Độ ẩm</span>
                <span className="text-2xl font-bold text-emerald-400">85.2%</span>
              </div>
              <div className="bg-[#080c14] p-4 rounded-xl border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400 text-sm">CO2</span>
                <span className="text-2xl font-bold text-amber-400">650 ppm</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-5 border-purple-500/20">
            <h3 className="font-bold text-purple-400 mb-4 font-['Outfit']">QUẢN LÝ VÒNG ĐỜI PHÔI</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">Tổng phôi (5000)</span>
                  <span className="text-cyan-400">100%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5"><div className="bg-cyan-500 h-1.5 rounded-full w-full"></div></div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">Phôi Non</span>
                  <span className="text-emerald-400">40%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5"><div className="bg-emerald-500 h-1.5 rounded-full w-[40%]"></div></div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">Phôi Lớn</span>
                  <span className="text-blue-400">50%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5"><div className="bg-blue-500 h-1.5 rounded-full w-[50%]"></div></div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">Phôi Hỏng / Nhiễm</span>
                  <span className="text-rose-400">2%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5"><div className="bg-rose-500 h-1.5 rounded-full w-[2%]"></div></div>
              </div>
            </div>
          </div>
        </div>

        {/* CỘT 2+3: ĐIỀU KHIỂN & AI ALERT */}
        <div className="lg:col-span-2 space-y-6 flex flex-col">
          {/* AI Alert Box */}
          <div className="glass-panel p-5 border-rose-500/50 bg-rose-500/5 relative overflow-hidden shadow-[0_0_20px_rgba(244,63,94,0.15)]">
            <div className="absolute top-0 left-0 w-1 h-full bg-rose-500"></div>
            <div className="flex items-start">
              <AlertOctagon className="w-8 h-8 text-rose-500 mr-4 flex-shrink-0 animate-pulse" />
              <div>
                <h3 className="text-rose-400 font-bold text-lg">AI ALERT: NGUY CƠ MỐC XANH</h3>
                <p className="text-slate-300 text-sm mt-1">Độ ẩm liên tục >88% trong 4h qua. AI dự báo 75% bùng phát mốc xanh tại khu vực B. Khuyến nghị: Bật Quạt Thông Gió & Đèn UV ngay.</p>
                <div className="mt-3 flex space-x-3">
                  <button className="px-3 py-1.5 bg-rose-500/20 border border-rose-500/50 text-rose-300 rounded text-xs hover:bg-rose-500/30 font-bold transition">Chạy Kịch Bản Khắc Phục AI</button>
                  <button className="px-3 py-1.5 bg-slate-800 border border-slate-600 text-slate-300 rounded text-xs hover:bg-slate-700 transition">Bỏ qua</button>
                </div>
              </div>
            </div>
          </div>

          {/* Bảng điều khiển thiết bị */}
          <div className="glass-panel p-5 border-cyan-500/20 flex-1">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-cyan-400 font-['Outfit'] text-lg">BẢNG ĐIỀU KHIỂN THIẾT BỊ</h3>
              <button className="text-xs text-cyan-400 flex items-center hover:text-cyan-300"><Plus className="w-4 h-4 mr-1"/> Thêm thiết bị</button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <DeviceCard icon={<Fan/>} name="Quạt Thông Gió" active={actuators.fan} onClick={() => toggleDevice('fan')} color="cyan" />
              <DeviceCard icon={<CloudRain/>} name="Bơm Phun Sương" active={actuators.mist} onClick={() => toggleDevice('mist')} color="emerald" />
              <DeviceCard icon={<Snowflake/>} name="Điều Hòa (25°C)" active={actuators.ac} onClick={() => toggleDevice('ac')} color="blue" />
              <DeviceCard icon={<Lightbulb/>} name="Đèn Chiếu Sáng" active={actuators.light} onClick={() => toggleDevice('light')} color="amber" />
              <DeviceCard icon={<Zap/>} name="Hệ Thống Đèn UV" active={actuators.uv} onClick={() => toggleDevice('uv')} color="purple" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DeviceCard({ icon, name, active, onClick, color }) {
  const baseColor = {
    cyan: 'bg-cyan-500 text-cyan-950 border-cyan-400 shadow-[0_0_15px_rgba(0,242,254,0.4)]',
    emerald: 'bg-emerald-500 text-emerald-950 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]',
    blue: 'bg-blue-500 text-blue-950 border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.4)]',
    amber: 'bg-amber-500 text-amber-950 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.4)]',
    purple: 'bg-purple-500 text-purple-950 border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.4)]',
  }[color];

  const inactiveColor = 'bg-[#0d1320] text-slate-400 border-slate-700 hover:border-slate-500';

  return (
    <div 
      onClick={onClick}
      className={`cursor-pointer border p-4 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-300 ${active ? baseColor : inactiveColor}`}
    >
      <div className={`mb-3 ${active ? 'animate-pulse' : ''}`}>
        {icon}
      </div>
      <span className="font-semibold text-sm">{name}</span>
      <div className="mt-2 text-[10px] uppercase tracking-widest font-bold">
        {active ? 'Đang Bật' : 'Đã Tắt'}
      </div>
    </div>
  );
}
