'use client';

import React, { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle, Volume2, ShieldAlert, Sliders, CheckSquare } from 'lucide-react';

// ============================================================================
// NOTIFICATION CENTER COMPONENT - PHÂN HỆ 8: CẢNH BÁO & TRUNG TÂM THÔNG BÁO (5 CHỨC NĂNG)
// ============================================================================
export default function NotificationCenter() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: '⚠️ CẢNH BÁO VI KHÍ HẬU: CO2 VƯỢT NGƯỠNG NGUY HIỂM',
      message: 'Nồng độ CO2 đo được từ cảm biến MQ-135 đạt 1050 PPM (Ngưỡng an toàn: < 800 PPM). Hệ thống đã bật còi hú và mở Servo Cửa gió 90°.',
      type: 'DANGER',
      time: '2026-07-24 00:10:15',
      isAcknowledged: false
    },
    {
      id: 2,
      title: '🍄 PHÁT HIỆN BỆNH MỐC XANH (TRICHODERMA) TỪ AI YOLO',
      message: 'Mô hình YOLO v8/v9 tại Jetson Orin Nano phát hiện mốc xanh với độ tin cậy 96.5% tại khung hình IMX219 (160° FOV).',
      type: 'AI_DISEASE',
      time: '2026-07-24 00:05:40',
      isAcknowledged: true
    }
  ]);

  const [thresholds, setThresholds] = useState({
    tempMin: 24.0,
    tempMax: 30.0,
    humMin: 80.0,
    humMax: 90.0,
    co2Max: 800
  });

  const handleAcknowledge = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isAcknowledged: true } : n));
    alert('✅ Đã xác nhận "Đã Xử Lý Sự Cố"! Đèn còi cảnh báo Neopixel RGB GPIO 48 đã tắt.');
  };

  return (
    <div className="glass-panel p-6 border-cyan-500/30 space-y-6">
      
      {/* HEADER PHÂN HỆ 8 */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 font-['Outfit']">
              PHÂN HỆ 8: TRUNG TÂM CẢNH BÁO & THÔNG BÁO PWA (5 CHỨC NĂNG)
            </h2>
            <p className="text-xs text-slate-400">
              Nhận Push Notifications, Đồng bộ Còi Hú / LED RGB GPIO 48, Cấu hình Ngưỡng Cảnh Báo và Quy trình Acknowledge
            </p>
          </div>
        </div>
      </div>

      {/* CẤU HÌNH NGƯỠNG CẢNH BÁO (THRESHOLD CONFIGURATION) */}
      <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-3">
        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
          <Sliders className="w-4 h-4 text-cyan-400" />
          <span>Thiết Lập Ngưỡng Cảnh Báo Trần / Đáy (Alert Thresholds)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono pt-2">
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
            <span className="text-slate-400 block">Nhiệt Độ An Toàn (°C):</span>
            <span className="text-cyan-300 font-bold text-sm">{thresholds.tempMin}°C - {thresholds.tempMax}°C</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
            <span className="text-slate-400 block">Độ Ẩm An Toàn (%RH):</span>
            <span className="text-cyan-300 font-bold text-sm">{thresholds.humMin}% - {thresholds.humMax}%</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
            <span className="text-slate-400 block">Ngưỡng Trần CO2 (PPM):</span>
            <span className="text-rose-400 font-bold text-sm">&lt; {thresholds.co2Max} PPM</span>
          </div>
        </div>
      </div>

      {/* HỘP THƯ THÔNG BÁO & QUY TRÌNH XÁC NHẬN ACKNOWLEDGE */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
          Hộp Thư Thông Báo Sự Cố (Notification Center)
        </h3>

        <div className="space-y-3">
          {notifications.map((n) => (
            <div 
              key={n.id} 
              className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition ${
                n.type === 'DANGER' ? 'bg-rose-950/30 border-rose-500/50' : 'bg-pink-950/30 border-pink-500/50'
              }`}
            >
              <div className="space-y-1">
                <span className="text-xs font-bold text-slate-100">{n.title}</span>
                <p className="text-xs text-slate-300">{n.message}</p>
                <p className="text-[10px] text-slate-500 font-mono">{n.time}</p>
              </div>

              {/* Nút bấm Quy trình Xác nhận Acknowledge Đã Xử Lý */}
              <div>
                {n.isAcknowledged ? (
                  <span className="px-3 py-1 bg-emerald-950 text-emerald-300 border border-emerald-500/40 rounded-lg text-xs font-bold flex items-center space-x-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>ĐÃ XỬ LÝ</span>
                  </span>
                ) : (
                  <button
                    onClick={() => handleAcknowledge(n.id)}
                    className="px-4 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-bold shadow-lg flex items-center space-x-1"
                  >
                    <CheckSquare className="w-4 h-4" />
                    <span>BẤM "ĐÃ XỬ LÝ"</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
