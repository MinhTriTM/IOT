'use client';

import React, { useState, useEffect } from 'react';
import { Cpu, Wifi, Bell, ShieldCheck, Download, RefreshCw, User, Activity } from 'lucide-react';

// ============================================================================
// HEADER NAV COMPONENT - BAR ĐIỀU HƯỚNG PWA CYBER-GLASSMORPHISM
// ============================================================================
export default function HeaderNav({ isEspOnline = true, isJetsonOnline = true, unreadCount = 2 }) {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    // Lắng nghe sự kiện cài đặt PWA Add-to-HomeScreen từ trình duyệt
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setCanInstall(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      console.log('[PWA] Người dùng đã cài ứng dụng lên màn hình chính');
    }
    setDeferredPrompt(null);
    setCanInstall(false);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-cyan-500/20 px-4 py-3 shadow-lg shadow-cyan-950/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* LOGO & DỰ ÁN */}
        <div className="flex items-center space-x-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/30">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-extrabold tracking-wide text-cyber-gradient font-['Outfit']">
                BTL_IOT NẤM VÂN CHI ĐỎ
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-cyan-950/80 text-cyan-400 border border-cyan-500/30 rounded-full">
                PWA v1.0.4
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Nền Tảng Giám Sát Vi Khí Hậu & AI Deep Learning (ESP32-S3 + Orin Nano)
            </p>
          </div>
        </div>

        {/* TRẠNG THÁI KẾT NỐI PHẦN CỨNG & NÚT PWA */}
        <div className="flex items-center space-x-3">
          
          {/* Status ESP32-S3 */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
            <Wifi className={`w-3.5 h-3.5 ${isEspOnline ? 'text-emerald-400 animate-pulse' : 'text-rose-500'}`} />
            <span className="text-slate-300 font-medium">ESP32-S3:</span>
            <span className={`font-bold ${isEspOnline ? 'text-emerald-400' : 'text-rose-500'}`}>
              {isEspOnline ? 'ONLINE (COM15)' : 'OFFLINE'}
            </span>
          </div>

          {/* Status Jetson Orin Nano */}
          <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs">
            <Activity className={`w-3.5 h-3.5 ${isJetsonOnline ? 'text-cyan-400 animate-spin' : 'text-rose-500'}`} />
            <span className="text-slate-300 font-medium">Jetson AI:</span>
            <span className={`font-bold ${isJetsonOnline ? 'text-cyan-400' : 'text-rose-500'}`}>
              {isJetsonOnline ? 'YOLO RUNNING' : 'STOPPED'}
            </span>
          </div>

          {/* Nút Cài đặt PWA App */}
          {canInstall && (
            <button
              onClick={handleInstallClick}
              className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md shadow-cyan-500/20 hover:brightness-110 transition duration-200"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Cài App PWA</span>
            </button>
          )}

          {/* Nút Thông Báo Cảnh Báo */}
          <button className="relative p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition">
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-slate-950">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Avatar Người Dùng */}
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-bold text-xs shadow-inner">
              <User className="w-4 h-4" />
            </div>
          </div>

        </div>

      </div>
    </header>
  );
}
