'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  MapPin, 
  Cpu, 
  Sparkles, 
  Sliders, 
  Bell, 
  FileText, 
  Users, 
  ShieldCheck, 
  LogOut 
} from 'lucide-react';

// ============================================================================
// SIDEBAR COMPONENT - THANH ĐIỀU HƯỚNG 9 PHÂN HỆ CYBER-GLASSMORPHIC UI
// ============================================================================
export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'DASHBOARD', label: '1. Vi Khí Hậu Real-time', icon: LayoutDashboard, badge: 'LIVE' },
    { id: 'ACTUATORS', label: '2. Điều Khiển Chấp Hành', icon: Sliders },
    { id: 'AI_VISION', label: '3. AI Vision YOLO v8/v9', icon: Sparkles, badge: 'AI' },
    { id: 'GARDENS', label: '4. Quản Lý Vườn & Mùa Vụ', icon: MapPin },
    { id: 'DEVICES', label: '5. Thiết Bị Edge & OTA', icon: Cpu },
    { id: 'ALERTS', label: '6. Trung Tâm Cảnh Báo', icon: Bell, badge: '1' },
    { id: 'VIETGAP', label: '7. Báo Cáo VietGAP & PDF', icon: FileText },
    { id: 'USERS', label: '8. Quản Trị User & RBAC', icon: Users },
    { id: 'AUDIT', label: '9. Audit Logs & System', icon: ShieldCheck }
  ];

  return (
    <aside className="w-64 backdrop-blur-xl bg-slate-950/80 border-r border-cyan-500/20 p-4 flex flex-col justify-between hidden md:flex min-h-screen sticky top-0">
      <div className="space-y-6">
        
        {/* BRAND LOGO */}
        <div className="flex items-center space-x-3 px-2 py-1">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-cyber-gradient font-['Outfit'] tracking-wide">
              BTL_IOT SYSTEM
            </h2>
            <p className="text-[10px] text-slate-400">Nấm Vân Chi Đỏ AI</p>
          </div>
        </div>

        {/* DANH SÁCH MENU 9 PHÂN HỆ */}
        <nav className="space-y-1.5">
          <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
            9 Phân Hệ Quản Trị
          </p>
          
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/10 text-cyan-300 border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${
                    item.id === 'LIVE' || item.id === 'DASHBOARD' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' :
                    item.id === 'AI_VISION' ? 'bg-pink-950 text-pink-400 border border-pink-500/30' :
                    'bg-rose-950 text-rose-400 border border-rose-500/30'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* FOOTER USER CARD */}
      <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-full bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-bold text-[11px]">
            KG
          </div>
          <div>
            <p className="font-bold text-slate-200 text-[11px]">Kỹ Sư IoT</p>
            <p className="text-[9px] text-slate-500">Super Admin</p>
          </div>
        </div>
        <button className="text-slate-500 hover:text-rose-400 transition" title="Đăng xuất">
          <LogOut className="w-4 h-4" />
        </button>
      </div>

    </aside>
  );
}
