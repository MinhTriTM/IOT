'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Leaf, Lock, Mail, User } from 'lucide-react';

export default function LoginScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#080c14] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px]" />
      </div>

      <div className="glass-panel w-full max-w-md p-8 relative z-10 mx-4 border-cyan-500/30">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 mb-4 shadow-[0_0_15px_rgba(0,242,254,0.3)]">
            <Leaf className="w-10 h-10 text-cyan-400" />
          </div>
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 font-['Outfit']">
            NẤM VÂN CHI AI
          </h1>
          <p className="text-slate-400 text-sm mt-2">Hệ Thống Giám Sát & Điều Khiển Vi Khí Hậu</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold text-cyan-500 uppercase tracking-wider mb-2">Họ Tên Chủ Vườn</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input required type="text" placeholder="Nhập họ và tên..." className="w-full bg-[#0d1320] border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl py-3 pl-10 pr-4 text-slate-200 outline-none transition-all placeholder:text-slate-600" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-cyan-500 uppercase tracking-wider mb-2">Email / SĐT</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input required type="text" placeholder="example@farm.com" className="w-full bg-[#0d1320] border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl py-3 pl-10 pr-4 text-slate-200 outline-none transition-all placeholder:text-slate-600" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-cyan-500 uppercase tracking-wider mb-2">Mật Khẩu</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input required type="password" placeholder="••••••••" className="w-full bg-[#0d1320] border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl py-3 pl-10 pr-4 text-slate-200 outline-none transition-all placeholder:text-slate-600" />
            </div>
          </div>

          <button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-[#080c14] font-bold py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(0,242,254,0.4)] mt-6">
            {isLogin ? 'VÀO HỆ THỐNG' : 'ĐĂNG KÝ'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button onClick={() => setIsLogin(!isLogin)} className="text-sm text-slate-400 hover:text-cyan-400 transition-colors">
            {isLogin ? 'Chưa có tài khoản? Đăng ký ngay' : 'Đã có tài khoản? Đăng nhập'}
          </button>
        </div>
      </div>
    </div>
  );
}
