'use client';

import React, { useState } from 'react';
import { Users, ShieldCheck, Key, Lock, UserPlus, Eye, AlertCircle } from 'lucide-react';

// ============================================================================
// USER MANAGEMENT COMPONENT - PHÂN HỆ 1 & 2: PHÂN QUYỀN RBAC & AUDIT LOGS
// ============================================================================
export default function UserManagement() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Chuyên gia Kỹ sư IoT', email: 'admin@btl-iot.vn', role: 'SUPER_ADMIN', status: 'ACTIVE', phone: '0987654321' },
    { id: 2, name: 'Chủ Vườn Nấm Vân Chi Đỏ', email: 'manager@vanchido.vn', role: 'FARM_MANAGER', status: 'ACTIVE', phone: '0912345678' },
    { id: 3, name: 'Kỹ thuật viên Trại Nấm A1', email: 'worker01@vanchido.vn', role: 'WORKER', status: 'ACTIVE', phone: '0933445566' }
  ]);

  const [tokens, setTokens] = useState([
    { id: 1, device: 'ESP32-S3 Master Node 01', mac: '48:E7:29:C5:10:A1', tokenKey: 'esp32_token_sec_99a88b77c66d', created: '2026-06-01' },
    { id: 2, device: 'Jetson Orin Nano AI Station', mac: '70:66:55:44:33:22', tokenKey: 'jetson_token_sec_11x22y33z44w', created: '2026-06-01' }
  ]);

  return (
    <div className="glass-panel p-6 border-cyan-500/30 space-y-6">
      
      {/* HEADER PHÂN HỆ */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 font-['Outfit']">
              PHÂN HỆ 1 & 2: PHÂN QUYỀN RBAC & CẤP TOKEN BẢO MẬT PHẦN CỨNG
            </h2>
            <p className="text-xs text-slate-400">
              Quản lý danh sách Super Admin, Chủ Vườn, Nhân Viên và sinh API Tokens cho ESP32-S3 / Orin Nano
            </p>
          </div>
        </div>

        <button className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md">
          <UserPlus className="w-4 h-4" />
          <span>THÊM TÀI KHOẢN MỚI</span>
        </button>
      </div>

      {/* BẢNG QUẢN LÝ NGƯỜI DÙNG RBAC */}
      <div className="bg-slate-900/80 rounded-xl border border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Danh Sách Tài Khoản & Vai Trò (Role-Based Access Control)</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-mono">
              <tr>
                <th className="p-3">Họ & Tên</th>
                <th className="p-3">Email Đăng Nhập</th>
                <th className="p-3">Số Điện Thoại</th>
                <th className="p-3">Vai Trò (Role)</th>
                <th className="p-3">Trạng Thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/40">
                  <td className="p-3 font-bold text-slate-100">{u.name}</td>
                  <td className="p-3 text-cyan-400">{u.email}</td>
                  <td className="p-3">{u.phone}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                      u.role === 'SUPER_ADMIN' ? 'bg-purple-950 text-purple-300 border border-purple-500/40' :
                      u.role === 'FARM_MANAGER' ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40' :
                      'bg-slate-800 text-slate-400'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className="text-emerald-400 font-bold">● {u.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CẤP TOKEN PHẦN CỨNG ESP32 & JETSON NANO */}
      <div className="bg-slate-900/80 rounded-xl border border-slate-800 p-5 space-y-3">
        <div className="flex justify-between items-center pb-2 border-b border-slate-800">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
            <Key className="w-4 h-4 text-cyan-400" />
            <span>Mã Bảo Mật API Tokens Cho Phần Cứng (ESP32-S3 & Jetson Orin Nano)</span>
          </h3>
          <button className="px-3 py-1 rounded-lg text-xs font-bold bg-slate-800 text-cyan-300 border border-slate-700 hover:bg-slate-700">
            + Sinh Token Mới
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {tokens.map((t) => (
            <div key={t.id} className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1 font-mono text-xs">
              <p className="font-bold text-slate-200">{t.device}</p>
              <p className="text-[10px] text-slate-500">MAC: {t.mac}</p>
              <div className="p-2 bg-slate-900 rounded border border-cyan-500/20 text-cyan-300 flex justify-between items-center text-[11px]">
                <span>{t.tokenKey}</span>
                <button onClick={() => alert('🔑 Đã sao chép API Token bảo mật!')} className="text-[10px] font-bold bg-cyan-950 px-2 py-0.5 rounded border border-cyan-500/40 hover:bg-cyan-900">
                  Copy
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
