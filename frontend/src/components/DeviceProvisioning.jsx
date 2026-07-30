'use client';

import React, { useState } from 'react';
import { Cpu, Wifi, Activity, RefreshCw, UploadCloud, ShieldAlert, CheckCircle2, QrCode, Power } from 'lucide-react';

// ============================================================================
// DEVICE PROVISIONING COMPONENT - PHÂN HỆ 4: CẤU HÌNH THIẾT BỊ EDGE & IOT
// ============================================================================
export default function DeviceProvisioning() {
  const [devices, setDevices] = useState([
    {
      id: 1,
      name: 'ESP32-S3 Master DevKitC-1 N16R8',
      mac: '48:E7:29:C5:10:A1',
      type: 'ESP32_S3_MASTER',
      firmware: 'v1.0.4',
      ip: '192.168.1.105',
      port: 'COM15',
      isOnline: true,
      lastPing: 'Vừa xong (0ms)'
    },
    {
      id: 2,
      name: 'Jetson Orin Nano 8GB AI Station',
      mac: '70:66:55:44:33:22',
      type: 'JETSON_ORIN_AI',
      firmware: 'v2.1.0 (TensorRT)',
      ip: '192.168.1.200',
      port: 'ETH0',
      isOnline: true,
      lastPing: 'Vừa xong (0ms)'
    }
  ]);

  const [isUpdatingOta, setIsUpdatingOta] = useState(false);

  const handleTriggerOta = (deviceName) => {
    setIsUpdatingOta(true);
    setTimeout(() => {
      setIsUpdatingOta(false);
      alert(`✅ Đã hoàn tất cập nhật bản vá Firmware OTA v1.0.5 cho [${deviceName}] qua sóng Wi-Fi Mesh!`);
    }, 1500);
  };

  return (
    <div className="glass-panel p-6 border-cyan-500/30 space-y-6">
      
      {/* HEADER PHÂN HỆ */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 font-['Outfit']">
              PHÂN HỆ 4: CẤU HÌNH THIẾT BỊ EDGE & IOT (DEVICE PROVISIONING)
            </h2>
            <p className="text-xs text-slate-400">
              Quản lý trạm ESP32-S3 Master, Orin Nano AI, kiểm tra Heartbeat và đẩy bản vá Firmware OTA
            </p>
          </div>
        </div>

        <button className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-950">
          <QrCode className="w-4 h-4" />
          <span>QUÉT MÃ QR THÊM NODE</span>
        </button>
      </div>

      {/* DANH SÁCH THIẾT BỊ EDGE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {devices.map((d) => (
          <div key={d.id} className="bg-slate-900/80 rounded-xl border border-slate-800 p-5 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${
                  d.isOnline ? 'bg-emerald-950 text-emerald-400 border-emerald-500/30' : 'bg-rose-950 text-rose-400 border-rose-500/30'
                }`}>
                  {d.isOnline ? '🟢 ONLINE' : '🔴 OFFLINE'}
                </span>
                <h3 className="text-sm font-bold text-slate-100 mt-1.5 font-['Outfit']">{d.name}</h3>
                <p className="text-xs text-slate-400 font-mono">MAC: {d.mac}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-800 text-xs font-mono">
              <div>
                <span className="text-slate-500 text-[10px] block">Phiên bản Firmware:</span>
                <span className="font-bold text-cyan-400">{d.firmware}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Địa chỉ IP Local:</span>
                <span className="font-bold text-slate-200">{d.ip} ({d.port})</span>
              </div>
            </div>

            {/* CHỨC NĂNG ĐIỀU KHIỂN THIẾT BỊ TỪ XA */}
            <div className="flex justify-between items-center pt-1">
              <button
                onClick={() => alert(`🔄 Đã gửi lệnh Remote Reboot khởi động lại [${d.name}]!`)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700"
              >
                <Power className="w-3.5 h-3.5 inline mr-1 text-amber-400" />
                Khởi Động Lại
              </button>

              <button
                onClick={() => handleTriggerOta(d.name)}
                disabled={isUpdatingOta}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 transition disabled:opacity-50"
              >
                <UploadCloud className="w-3.5 h-3.5 inline mr-1" />
                {isUpdatingOta ? 'ĐANG ĐẨY OTA...' : 'Cập Nhật Firmware OTA'}
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
