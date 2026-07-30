'use client';
import { User, ShieldCheck, Database, Wifi, Cpu, Smartphone } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400 font-['Outfit']">
        Hồ Sơ & Trạng Thái Hệ Thống
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="glass-panel p-6 border-amber-500/20 col-span-1 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 p-1 mb-4 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
            <div className="w-full h-full bg-[#080c14] rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-amber-400" />
            </div>
          </div>
          <h2 className="text-xl font-bold text-slate-100">Nguyễn Đình Nam</h2>
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-wider mt-1">Admin Tổng</p>
          <div className="w-full h-px bg-slate-800 my-4"></div>
          <div className="w-full text-left space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">Email:</span> <span className="text-slate-200">admin@iotfarm.vn</span></div>
            <div className="flex justify-between"><span className="text-slate-400">SĐT:</span> <span className="text-slate-200">098xxxxxxx</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Ngày tạo:</span> <span className="text-slate-200">01/01/2026</span></div>
          </div>
          <button className="mt-6 w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition">Chỉnh sửa hồ sơ</button>
        </div>

        {/* System Connections */}
        <div className="glass-panel p-6 border-cyan-500/20 col-span-1 md:col-span-2">
          <h3 className="font-bold text-cyan-400 mb-6 flex items-center">
            <ShieldCheck className="w-5 h-5 mr-2" /> Trạng Thái Kết Nối API & Nền Tảng
          </h3>
          
          <div className="space-y-4">
            <ConnectionCard 
              icon={<Database />} name="Firebase Realtime DB" 
              status="Connected" ping="45ms" desc="Đồng bộ Telemetry vi khí hậu" color="text-amber-400" bg="bg-amber-500/10" 
            />
            <ConnectionCard 
              icon={<Cpu />} name="NVIDIA Jetson Orin Nano" 
              status="Connected" ping="12ms" desc="Edge AI Vision - Phân tích Camera" color="text-emerald-400" bg="bg-emerald-500/10" 
            />
            <ConnectionCard 
              icon={<Database />} name="MySQL XAMPP Local" 
              status="Warning" ping="210ms" desc="Lưu trữ lịch sử dài hạn (Chậm)" color="text-rose-400" bg="bg-rose-500/10" 
            />
            <ConnectionCard 
              icon={<Smartphone />} name="Blynk IoT Server" 
              status="Connected" ping="85ms" desc="App di động điều khiển khẩn cấp" color="text-cyan-400" bg="bg-cyan-500/10" 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ConnectionCard({ icon, name, status, ping, desc, color, bg }) {
  const isOk = status === 'Connected';
  return (
    <div className="flex items-center justify-between p-4 bg-[#0d1320] border border-slate-800 rounded-xl hover:border-slate-600 transition-colors">
      <div className="flex items-center">
        <div className={`p-3 rounded-xl mr-4 ${bg} ${color}`}>
          {icon}
        </div>
        <div>
          <h4 className="font-bold text-slate-200">{name}</h4>
          <p className="text-xs text-slate-500">{desc}</p>
        </div>
      </div>
      <div className="text-right">
        <div className={`text-sm font-bold flex items-center justify-end ${isOk ? 'text-emerald-400' : 'text-rose-400'}`}>
          <span className={`w-2 h-2 rounded-full mr-2 ${isOk ? 'bg-emerald-400' : 'bg-rose-400 animate-pulse'}`}></span>
          {status}
        </div>
        <div className="text-xs text-slate-400 mt-1">Ping: {ping}</div>
      </div>
    </div>
  );
}
