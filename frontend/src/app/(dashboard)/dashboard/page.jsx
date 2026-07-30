'use client';
import Link from 'next/link';
import { Plus, Tent, Thermometer, Droplets, Wind, Sun, AlertTriangle } from 'lucide-react';

export default function DashboardOverview() {
  const farms = [
    {
      id: 1, name: 'Nhà Nấm Vân Chi 01', location: 'Khu A', status: 'Online',
      temp: 27.5, hum: 85, co2: 600, light: 450,
      aiAlert: 'Bình thường'
    },
    {
      id: 2, name: 'Nhà Nấm Linh Chi 02', location: 'Khu B', status: 'Online',
      temp: 29.1, hum: 70, co2: 800, light: 200,
      aiAlert: 'Cảnh báo nhiệt độ cao', alertType: 'warning'
    },
    {
      id: 3, name: 'Nhà Nấm Bào Ngư 03', location: 'Khu C', status: 'Offline',
      temp: '--', hum: '--', co2: '--', light: '--',
      aiAlert: 'Mất kết nối Jetson'
    }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 font-['Outfit']">
          Tổng Quan Các Nhà Nấm
        </h1>
        <button className="flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-black font-semibold rounded-xl hover:scale-105 transition-transform shadow-[0_0_15px_rgba(0,242,254,0.3)]">
          <Plus className="w-5 h-5 mr-1" /> Tạo Nhà Nấm Mới
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {farms.map((farm) => (
          <div key={farm.id} className="glass-panel p-5 border-cyan-500/20 hover:border-cyan-400/50 flex flex-col group">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg mr-3 ${farm.status === 'Online' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                  <Tent className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-100">{farm.name}</h3>
                  <p className="text-xs text-slate-400">{farm.location}</p>
                </div>
              </div>
              <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full ${farm.status === 'Online' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'}`}>
                {farm.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4 flex-1">
              <div className="bg-[#080c14]/50 p-3 rounded-xl border border-slate-700/50">
                <div className="text-slate-400 text-xs flex items-center"><Thermometer className="w-3 h-3 mr-1"/> Nhiệt độ</div>
                <div className="text-xl font-bold text-cyan-400">{farm.temp}°C</div>
              </div>
              <div className="bg-[#080c14]/50 p-3 rounded-xl border border-slate-700/50">
                <div className="text-slate-400 text-xs flex items-center"><Droplets className="w-3 h-3 mr-1"/> Độ ẩm</div>
                <div className="text-xl font-bold text-emerald-400">{farm.hum}%</div>
              </div>
              <div className="bg-[#080c14]/50 p-3 rounded-xl border border-slate-700/50">
                <div className="text-slate-400 text-xs flex items-center"><Wind className="w-3 h-3 mr-1"/> CO2</div>
                <div className="text-xl font-bold text-amber-400">{farm.co2} ppm</div>
              </div>
              <div className="bg-[#080c14]/50 p-3 rounded-xl border border-slate-700/50">
                <div className="text-slate-400 text-xs flex items-center"><Sun className="w-3 h-3 mr-1"/> Ánh sáng</div>
                <div className="text-xl font-bold text-amber-200">{farm.light} lux</div>
              </div>
            </div>

            <div className={`p-3 rounded-xl border mb-4 flex items-start text-xs ${farm.alertType === 'warning' ? 'bg-amber-500/10 border-amber-500/30 text-amber-300' : farm.status === 'Offline' ? 'bg-rose-500/10 border-rose-500/30 text-rose-300' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'}`}>
              <AlertTriangle className="w-4 h-4 mr-2 flex-shrink-0" />
              <span className="font-medium">AI Alert: {farm.aiAlert}</span>
            </div>

            <Link href={`/farm/${farm.id}`} className="block w-full">
              <button className="w-full py-2.5 rounded-xl bg-slate-800 text-cyan-400 font-semibold border border-slate-700 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/40 transition-all">
                Xem Chi Tiết
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
