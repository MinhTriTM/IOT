'use client';

import React, { useState } from 'react';
import { FileText, Download, FileSpreadsheet, CheckCircle2, ShieldCheck, Printer } from 'lucide-react';

// ============================================================================
// VIETGAP EXPORTER COMPONENT - PHÂN HỆ 9: NHẬT KÝ & BÁO CÁO VIETGAP PDF
// ============================================================================
export default function VietgapExporter() {
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingExcel, setIsExportingExcel] = useState(false);

  const handleExportPdf = () => {
    setIsExportingPdf(true);
    setTimeout(() => {
      setIsExportingPdf(false);
      alert('📄 Đã tự động khởi tạo và tải về tệp Báo cáo Truy xuất nguồn gốc VietGAP (PDF) đúng chuẩn Bộ Nông Nghiệp!');
    }, 1200);
  };

  const handleExportExcel = () => {
    setIsExportingExcel(true);
    setTimeout(() => {
      setIsExportingExcel(false);
      alert('📊 Đã trích xuất tệp dữ liệu vi khí hậu thô (.CSV/Excel) phục vụ phân tích kỹ thuật!');
    }, 1000);
  };

  return (
    <div className="glass-panel p-6 border-cyan-500/30 space-y-6">
      
      {/* HEADER PHÂN HỆ */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 font-['Outfit']">
              PHÂN HỆ 9: DATABASE, NHẬT KÝ & BÁO CÁO TRUY XUẤT NGUỒN GỐC VIETGAP
            </h2>
            <p className="text-xs text-slate-400">
              Đóng gói lịch sử vi khí hậu, nhật ký chẩn đoán sâu bệnh nấm Vân Chi Đỏ thành báo cáo chuẩn hóa
            </p>
          </div>
        </div>
      </div>

      {/* KHỐI XUẤT FILE PDF & EXCEL */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* XUẤT PDF VIETGAP */}
        <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/20">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100 font-['Outfit']">Xuất Báo Cáo VietGAP (PDF Generator)</h3>
              <p className="text-xs text-slate-400">Tệp PDF mẫu chứng nhận nguồn gốc xuất xứ nông sản</p>
            </div>
          </div>

          <ul className="text-xs text-slate-300 space-y-1.5 list-disc pl-4 font-mono">
            <li>Bao gồm nhật ký vi khí hậu 24/7 từ DHT11, MQ-135, BH1750.</li>
            <li>Lịch sử chẩn đoán nấm mốc từ mô hình YOLO v8/v9 Jetson Orin.</li>
            <li>Mã QR Code xác thực tính bảo mật chống làm giả.</li>
          </ul>

          <button
            onClick={handleExportPdf}
            disabled={isExportingPdf}
            className="w-full py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-lg shadow-rose-500/20 hover:brightness-110 transition disabled:opacity-50"
          >
            <Download className="w-4 h-4 inline mr-2" />
            {isExportingPdf ? 'ĐANG TẠO BÁO CÁO PDF...' : ' TẢI BÁO CÁO VIETGAP (PDF)'}
          </button>
        </div>

        {/* XUẤT EXCEL CSV */}
        <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100 font-['Outfit']">Kết Xuất Dữ Liệu Thô (.CSV / Excel)</h3>
              <p className="text-xs text-slate-400">Trích xuất bảng tính cho kỹ sư nông nghiệp phân tích</p>
            </div>
          </div>

          <ul className="text-xs text-slate-300 space-y-1.5 list-disc pl-4 font-mono">
            <li>Dữ liệu chuỗi thời gian (Telemetry Time-Series Logs).</li>
            <li>Tần suất đóng/mở cửa gió Động cơ Servo SG90.</li>
            <li>Báo cáo tổng hợp trung bình theo giờ, ngày, tuần.</li>
          </ul>

          <button
            onClick={handleExportExcel}
            disabled={isExportingExcel}
            className="w-full py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/20 hover:brightness-110 transition disabled:opacity-50"
          >
            <FileSpreadsheet className="w-4 h-4 inline mr-2" />
            {isExportingExcel ? 'ĐANG TRÍCH XUẤT EXCEL...' : '📊 XUẤT BẢNG TÍNH EXCEL (.CSV)'}
          </button>
        </div>

      </div>

    </div>
  );
}
