'use client';

import React, { useState } from 'react';
import { MapPin, Plus, Calendar, Layers, UserCheck, Archive, CheckCircle, Edit3 } from 'lucide-react';

// ============================================================================
// GARDEN MANAGER COMPONENT - PHÂN HỆ 3: QUẢN LÝ VƯỜN & MÙA VỤ NUÔI CẤY
// ============================================================================
export default function GardenManager() {
  const [gardens, setGardens] = useState([
    {
      id: 1,
      name: 'Trang Trại Nấm Vân Chi Đỏ - Khu A',
      location: 'Hòa Lạc, Thạch Thất, Hà Nội',
      area: 500,
      mushroomType: 'Nấm Vân Chi Đỏ (Ganoderma lucidum)',
      status: 'ACTIVE',
      zonesCount: 4,
      currentBatch: 'VC2026-DOT1',
      startDate: '2026-06-01',
      expectedHarvest: '2026-09-30'
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="glass-panel p-6 border-cyan-500/30 space-y-6">
      
      {/* HEADER PHÂN HỆ */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 font-['Outfit']">
              PHÂN HỆ 3: QUẢN LÝ VƯỜN NẤM & MÙA VỤ NUÔI CẤY
            </h2>
            <p className="text-xs text-slate-400">
              Khai báo trang trại, phân lô khu vực (Zones) và theo dõi tiến độ thu hoạch
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md shadow-cyan-500/20 hover:brightness-110 transition"
        >
          <Plus className="w-4 h-4" />
          <span>TẠO VƯỜN NẤM MỚI</span>
        </button>
      </div>

      {/* DANH SÁCH VƯỜN NẤM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {gardens.map((g) => (
          <div key={g.id} className="bg-slate-900/80 rounded-xl border border-slate-800 p-5 space-y-4 hover:border-cyan-500/40 transition">
            <div className="flex justify-between items-start">
              <div>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-500/30 rounded-full">
                  {g.status}
                </span>
                <h3 className="text-sm font-bold text-slate-100 mt-1 font-['Outfit']">{g.name}</h3>
                <p className="text-xs text-slate-400 flex items-center space-x-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{g.location}</span>
                </p>
              </div>
              <button className="text-slate-400 hover:text-cyan-300 p-1">
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-800 text-xs">
              <div>
                <span className="text-slate-500 text-[10px]">Chủng nấm nuôi cấy:</span>
                <p className="font-bold text-cyan-300">{g.mushroomType}</p>
              </div>
              <div>
                <span className="text-slate-500 text-[10px]">Quy mô diện tích:</span>
                <p className="font-bold text-slate-200">{g.area} m² ({g.zonesCount} Khu Vực)</p>
              </div>
            </div>

            {/* MÙA VỤ HIỆN TẠI */}
            <div className="p-3 bg-slate-950/80 rounded-lg border border-slate-800/80 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-amber-400">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Mùa vụ hiện tại: {g.currentBatch}</span>
                </span>
                <span className="text-[10px] bg-amber-950 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                  ĐANG PHÁT TRIỂN
                </span>
              </div>

              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>Bắt đầu: {g.startDate}</span>
                <span>Dự kiến thu hoạch: {g.expectedHarvest}</span>
              </div>
            </div>

            <div className="flex justify-end space-x-2 pt-1">
              <button className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-cyan-300 hover:bg-slate-700">
                <Layers className="w-3.5 h-3.5 inline mr-1" />
                Xem 4 Khu Vực (Zones)
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
