'use client';

import React, { useState } from 'react';
import { User, KeyRound, Shield, LogIn, UserPlus, Globe, Sun, Moon, Sparkles, CheckCircle, Smartphone, Lock, Mail } from 'lucide-react';

// ============================================================================
// AUTH & PROFILE COMPONENT - PHÂN HỆ 1: XÁC THỰC & HỒ SƠ TÀI KHOẢN (8 CHỨC NĂNG)
// ============================================================================
export default function AuthProfileModal({ isOpen, onClose }) {
  const [authMode, setAuthMode] = useState('PROFILE'); // 'LOGIN', 'REGISTER', '2FA', 'RECOVER', 'PROFILE'
  const [language, setLanguage] = useState('vi');
  const [themeMode, setThemeMode] = useState('CYBER');
  const [is2faEnabled, setIs2faEnabled] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-panel max-w-lg w-full p-6 border-cyan-500/40 neon-glow-cyan relative space-y-5">
        
        {/* HEADER MODAL */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-slate-100 font-['Outfit']">
              PHÂN HỆ 1: XÁC THỰC & HỒ SƠ CÁ NHÂN CỦA BẠN
            </h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-sm font-bold">✕</button>
        </div>

        {/* MENU TỰA ĐỀ TAB AUTH */}
        <div className="flex space-x-2 border-b border-slate-800 pb-2 text-xs">
          <button 
            onClick={() => setAuthMode('PROFILE')} 
            className={`px-3 py-1 rounded-lg font-bold ${authMode === 'PROFILE' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400'}`}
          >
            👤 Hồ Sơ
          </button>
          <button 
            onClick={() => setAuthMode('LOGIN')} 
            className={`px-3 py-1 rounded-lg font-bold ${authMode === 'LOGIN' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400'}`}
          >
            🔐 Đăng Nhập / SSO
          </button>
          <button 
            onClick={() => setAuthMode('REGISTER')} 
            className={`px-3 py-1 rounded-lg font-bold ${authMode === 'REGISTER' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400'}`}
          >
            📝 Đăng Ký
          </button>
        </div>

        {/* 1. CHẾ ĐỘ HỒ SƠ & CÁ NHÂN HÓA */}
        {authMode === 'PROFILE' && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center space-x-4 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-base shadow-lg">
                KG
              </div>
              <div>
                <h4 className="font-bold text-slate-100 text-sm">Chuyên Gia Kỹ Sư IoT</h4>
                <p className="text-slate-400 text-[11px]">admin@btl-iot.vn • 0987654321</p>
                <span className="inline-block mt-1 px-2 py-0.5 text-[9px] font-bold bg-purple-950 text-purple-300 border border-purple-500/40 rounded">
                  SUPER ADMIN
                </span>
              </div>
            </div>

            {/* XÁC THỰC 2 BƯỚC (2FA OTP) */}
            <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <div>
                  <p className="font-bold text-slate-200">Bảo Mật 2 Bước (2FA OTP)</p>
                  <p className="text-[10px] text-slate-500">Mã xác thực gửi về Email/Phone khi đăng nhập</p>
                </div>
              </div>
              <button 
                onClick={() => setIs2faEnabled(!is2faEnabled)} 
                className={`px-3 py-1 rounded-lg font-bold text-[11px] ${is2faEnabled ? 'bg-emerald-500 text-black' : 'bg-slate-800 text-slate-400'}`}
              >
                {is2faEnabled ? 'ĐÃ BẬT 2FA' : 'TẮT'}
              </button>
            </div>

            {/* CÀI ĐẶT NGÔN NGỮ & GIAO DIỆN LIGHT/DARK/CYBER */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Ngôn ngữ:</label>
                <select 
                  value={language} 
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-1.5 text-xs text-slate-200 focus:outline-none"
                >
                  <option value="vi">🇻🇳 Tiếng Việt (Default)</option>
                  <option value="en">🇺🇸 English</option>
                </select>
              </div>

              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                <label className="text-[11px] font-bold text-slate-400 block mb-1">Theme UI Giao Diện:</label>
                <select 
                  value={themeMode} 
                  onChange={(e) => setThemeMode(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-1.5 text-xs text-slate-200 focus:outline-none"
                >
                  <option value="CYBER">💎 Cyber-Glassmorphism</option>
                  <option value="DARK">🌙 Dark Mode</option>
                  <option value="LIGHT">☀️ Light Mode</option>
                </select>
              </div>
            </div>

            <button 
              onClick={() => alert('🔒 Đã đăng xuất an toàn phiên làm việc trên các thiết bị!')}
              className="w-full mt-2 py-2 rounded-xl text-xs font-bold bg-rose-950 text-rose-300 border border-rose-500/40 hover:bg-rose-900 transition"
            >
              🚪 Đăng Xuất An Toàn Hủy Phiên
            </button>
          </div>
        )}

        {/* 2. CHẾ ĐỘ ĐĂNG NHẬP TIÊU CHUẨN & SSO ONE-TAP */}
        {authMode === 'LOGIN' && (
          <form onSubmit={(e) => { e.preventDefault(); alert('✅ Đăng nhập thành công!'); setAuthMode('PROFILE'); }} className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Email / Số Điện Thoại:</label>
              <input type="text" placeholder="admin@btl-iot.vn" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200" />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Mật khẩu:</label>
              <input type="password" placeholder="••••••••" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200" />
            </div>

            <button type="submit" className="w-full py-2 bg-cyan-500 text-black font-bold rounded-lg shadow-lg">
              🔑 Đăng Nhập Tiêu Chuẩn
            </button>

            <div className="relative my-3 text-center border-t border-slate-800 pt-2">
              <span className="text-[10px] text-slate-500 bg-slate-950 px-2">Hoặc Đăng Nhập 1-Chạm SSO</span>
            </div>

            {/* SSO GOOGLE & APPLE */}
            <div className="grid grid-cols-2 gap-2">
              <button 
                type="button" 
                onClick={() => alert('🌐 Đăng nhập SSO qua Google thành công!')}
                className="py-1.5 bg-slate-900 border border-slate-700 rounded-lg font-bold text-slate-200 hover:bg-slate-800"
              >
                G+ Google SSO
              </button>
              <button 
                type="button" 
                onClick={() => alert('🍎 Đăng nhập SSO qua Apple ID thành công!')}
                className="py-1.5 bg-slate-900 border border-slate-700 rounded-lg font-bold text-slate-200 hover:bg-slate-800"
              >
                 Apple SSO
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
