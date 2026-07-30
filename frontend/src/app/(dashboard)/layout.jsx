'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Tent, Activity, LineChart, User, LogOut, Bell } from 'lucide-react';

export default function DashboardLayout({ children }) {
  const pathname = usePathname();

  const menu = [
    { name: 'Tổng Quan', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Chi Tiết Vườn', icon: Tent, path: '/farm/1' },
    { name: 'Tự Động Hóa', icon: Activity, path: '/automations' },
    { name: 'Lịch Sử & AI', icon: LineChart, path: '/history' },
    { name: 'Hồ Sơ & Kết Nối', icon: User, path: '/profile' }
  ];

  return (
    <div className="flex h-screen bg-[#080c14] text-slate-200 overflow-hidden font-['Inter']">
      {/* SIDEBAR */}
      <aside className="w-64 glass-panel border-r border-y-0 border-l-0 rounded-none border-cyan-500/20 flex flex-col z-20">
        <div className="h-16 flex items-center px-6 border-b border-slate-800/50">
          <h1 className="text-xl font-bold font-['Outfit'] text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
            NẤM VÂN CHI AI
          </h1>
        </div>
        <div className="flex-1 overflow-y-auto py-4 space-y-2 px-3">
          {menu.map((item) => {
            const isActive = pathname === item.path || pathname.startsWith(item.path + '/');
            return (
              <Link key={item.path} href={item.path}>
                <div className={`flex items-center px-4 py-3 rounded-xl transition-all cursor-pointer ${isActive ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shadow-[0_0_10px_rgba(0,242,254,0.1)]' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'}`}>
                  <item.icon className="w-5 h-5 mr-3" />
                  <span className="font-medium text-sm">{item.name}</span>
                </div>
              </Link>
            )
          })}
        </div>
        <div className="p-4 border-t border-slate-800/50">
          <Link href="/login">
            <div className="flex items-center px-4 py-3 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors cursor-pointer">
              <LogOut className="w-5 h-5 mr-3" />
              <span className="font-medium text-sm">Đăng Xuất</span>
            </div>
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col relative z-10">
        <header className="h-16 glass-panel border-b border-y-0 border-x-0 rounded-none border-cyan-500/20 flex items-center justify-between px-6">
          <h2 className="text-lg font-semibold text-slate-100">Hệ Thống Giám Sát Vi Khí Hậu</h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse" />
              <span className="text-emerald-400">System Online</span>
            </div>
            <button className="p-2 bg-slate-800/50 rounded-full text-slate-400 hover:text-cyan-400 transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full"></span>
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6 scroll-smooth">
          {children}
        </main>
      </div>
    </div>
  );
}
