'use client';

import React, { useState } from 'react';
import { Sliders, Zap, Clock, ShieldCheck, Plus, Trash2, Power, History } from 'lucide-react';

// ============================================================================
// AUTOMATION ENGINE COMPONENT - PHÂN HỆ 6: ĐIỀU KHIỂN & TỰ ĐỘNG HÓA (6 CHỨC NĂNG)
// ============================================================================
export default function AutomationEngine() {
  const [rules, setRules] = useState([
    {
      id: 1,
      name: 'Thông gió tự động khi CO2 cao',
      condition: 'CO2 > 1000 PPM',
      action: 'Mở Servo SG90 Cửa Gió góc 90°',
      target: 'SERVO_VENT',
      isEnabled: true
    },
    {
      id: 2,
      name: 'Cảnh báo Đỏ khi Nồng độ CO2 vượt ngưỡng',
      condition: 'CO2 > 1000 PPM',
      action: 'Bật LED 2 (Đỏ - GPIO 16)',
      target: 'LED_CO2',
      isEnabled: true
    },
    {
      id: 3,
      name: 'Bật quạt làm mát khi Nhiệt độ cao',
      condition: 'Nhiệt độ > 31.0°C',
      action: 'Bật LED 4 (Vàng - GPIO 18)',
      target: 'LED_TEMP',
      isEnabled: true
    }
  ]);

  const [schedules, setSchedules] = useState([
    { id: 1, name: 'Chiếu sáng cố định buổi trưa', time: '12:00 - 14:00 mỗi ngày', action: 'Bật LED 3 Trắng (GPIO 17)', status: 'ACTIVE' }
  ]);

  const [actionLogs, setActionLogs] = useState([
    { id: 1, time: '2026-07-24 00:10:15', source: 'AUTO_RULE', detail: 'Tự động mở Servo SG90 thành góc 90° (CO2 = 1050ppm)' },
    { id: 2, time: '2026-07-23 23:45:00', source: 'MANUAL_SLIDER', detail: 'Kỹ thuật viên can thiệp chỉnh Servo SG90 thành góc 45°' }
  ]);

  return (
    <div className="glass-panel p-6 border-cyan-500/30 space-y-6">
      
      {/* HEADER PHÂN HỆ 6 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 font-['Outfit']">
              PHÂN HỆ 6: ĐIỀU KHIỂN & KỊCH BẢN TỰ ĐỘNG HÓA (RULES ENGINE)
            </h2>
            <p className="text-xs text-slate-400">
              Thiết lập logic "NẾU - THÌ", Lên lịch trình Timer Schedule và Lưu nhật ký điều khiển Action Log
            </p>
          </div>
        </div>

        <button 
          onClick={() => alert('⚡ Đã mở giao diện tạo kịch bản tự động hóa mới!')}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>TẠO KỊCH BẢN NẾU-THÌ MỚI</span>
        </button>
      </div>

      {/* DANH SÁCH KỊCH BẢN LOGIC NẾU - THÌ (RULES ENGINE) */}
      <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-4">
        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
          <Zap className="w-4 h-4 text-amber-400" />
          <span>Danh Sách Kịch Bản Logic NẾU - THÌ Đang Kích Hoạt</span>
        </h3>

        <div className="space-y-3">
          {rules.map((r) => (
            <div key={r.id} className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div>
                <span className="font-bold text-slate-100 block">{r.name}</span>
                <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                  <strong className="text-amber-400">NẾU:</strong> {r.condition} ➔ <strong className="text-cyan-400">THÌ:</strong> {r.action}
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-500/30 rounded">
                  ENABLED
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* KHỐI LÊN LỊCH TRÌNH TIMER SCHEDULE */}
      <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-3">
        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
          <Clock className="w-4 h-4 text-cyan-400" />
          <span>Lên Lịch Trình Chiếu Sáng / Tưới Tiêu Cố Định (Timer Schedule)</span>
        </h3>

        {schedules.map((s) => (
          <div key={s.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
            <div>
              <p className="font-bold text-slate-200">{s.name}</p>
              <p className="text-[10px] text-cyan-400 font-mono">⏰ Khung giờ: {s.time} • Hành động: {s.action}</p>
            </div>
            <span className="text-emerald-400 font-bold text-[10px]">● {s.status}</span>
          </div>
        ))}
      </div>

      {/* NHẬT KÝ ĐIỀU KHIỂN (ACTION LOG) */}
      <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-3">
        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
          <History className="w-4 h-4 text-slate-400" />
          <span>Nhật Ký Hành Động Điều Khiển (Actuator Action Logs)</span>
        </h3>

        <div className="space-y-2 font-mono text-[11px]">
          {actionLogs.map((log) => (
            <div key={log.id} className="p-2 bg-slate-950 rounded border border-slate-800/80 flex justify-between">
              <span className="text-slate-300">{log.detail}</span>
              <span className="text-slate-500">{log.time}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
