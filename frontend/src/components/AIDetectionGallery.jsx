'use client';

import React, { useState } from 'react';
import { Camera, Eye, AlertOctagon, CheckCircle2, RefreshCw, Send, Image as ImageIcon, Sparkles } from 'lucide-react';

// ============================================================================
// AI DETECTION GALLERY COMPONENT - HIỂN THỊ ẢNH CHẨN ĐOÁN BỆNH NẤM TỪ YOLO
// Xử lý đồ họa trực tiếp từ Waveshare IMX219 FOV 160° & SWC-02 trên Jetson Nano
// ============================================================================
export default function AiDetectionGallery({ detections = [] }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [feedbackLabel, setFeedbackLabel] = useState('GREEN_MOLD');
  const [feedbackNote, setFeedbackNote] = useState('');
  const [isCapturing, setIsCapturing] = useState(false);

  // Dữ liệu mẫu ảnh AI chẩn đoán bệnh nấm Vân Chi Đỏ nếu truyền rỗng
  const defaultDetections = [
    {
      id: 1,
      title: 'Phát hiện Mốc Xanh (Green Mold)',
      disease_type: 'GREEN_MOLD',
      confidence: 0.945,
      timestamp: '2026-07-24 00:10:15',
      image_url: '/assets/sample_green_mold.jpg',
      camera_name: 'IMX219 (160° FOV) - Jetson Orin',
      bbox: { x: 120, y: 80, w: 220, h: 190, label: 'Mốc Xanh (Trichoderma)' }
    },
    {
      id: 2,
      title: 'Tai nấm Vân Chi Đỏ Khỏe Mạnh',
      disease_type: 'HEALTHY',
      confidence: 0.982,
      timestamp: '2026-07-24 00:05:40',
      image_url: '/assets/sample_healthy.jpg',
      camera_name: 'SWC-02 Full HD Camera',
      bbox: { x: 150, y: 90, w: 260, h: 210, label: 'Khỏe Mạnh' }
    },
    {
      id: 3,
      title: 'Cảnh báo Mốc Trắng (White Mold)',
      disease_type: 'WHITE_MOLD',
      confidence: 0.891,
      timestamp: '2026-07-23 23:45:10',
      image_url: '/assets/sample_white_mold.jpg',
      camera_name: 'IR Camera Hello Face Login',
      bbox: { x: 90, y: 110, w: 180, h: 160, label: 'Mốc Trắng' }
    }
  ];

  const items = detections.length > 0 ? detections : defaultDetections;

  // Lệnh chụp ảnh snapshot từ xa
  const handleTakeSnapshot = () => {
    setIsCapturing(true);
    setTimeout(() => {
      setIsCapturing(false);
      alert('📷 Đã gửi lệnh chụp ảnh tức thời xuống Trạm Jetson Orin Nano qua MQTT!');
    }, 1200);
  };

  // Gửi phản hồi gán nhãn dữ liệu làm giàu tập huấn luyện (Transfer Learning PC RTX 4060)
  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    alert(`✅ Đã gửi phản hồi gán nhãn [${feedbackLabel}] về máy chủ PC Server RTX 4060 để làm giàu dữ liệu Transfer Learning!`);
    setSelectedImage(null);
    setFeedbackNote('');
  };

  return (
    <div className="glass-panel p-6 border-cyan-500/30 space-y-6">
      
      {/* HEADER & CHỨC NĂNG CHỤP TỨC THÌ */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-magenta-500/10 text-pink-500 border border-pink-500/30">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 font-['Outfit'] flex items-center space-x-2">
              <span>HỆ THỐNG AI VISION & CHẨN ĐOÁN BỆNH NẤM (YOLO v8/v9)</span>
            </h2>
            <p className="text-xs text-slate-400">
              Trích xuất luồng Camera WaveShare IMX219 (160° FOV) & SWC-02 xử lý đồ họa tại Jetson Orin Nano 8GB
            </p>
          </div>
        </div>

        <button
          onClick={handleTakeSnapshot}
          disabled={isCapturing}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg shadow-pink-500/20 hover:brightness-110 transition duration-200 disabled:opacity-50"
        >
          <Camera className={`w-4 h-4 ${isCapturing ? 'animate-spin' : ''}`} />
          <span>{isCapturing ? 'ĐANG CHỤP ẢNH...' : '📸 CHỤP ẢNH TỨC THỜI'}</span>
        </button>
      </div>

      {/* THƯ VIỆN HIỂN THỊ ẢNH CHẨN ĐOÁN */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((item) => (
          <div 
            key={item.id} 
            className="group relative bg-slate-900/80 rounded-xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition duration-300 shadow-md"
          >
            
            {/* THAM CHẤU HÌNH ẢNH MÔ PHỎNG VỚI BOUNDING BOX AI */}
            <div className="relative h-44 w-full bg-slate-950 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
              
              {/* Giả lập khung Bounding Box YOLO */}
              <div className="w-full h-full p-4 flex items-center justify-center relative">
                <div 
                  className={`border-2 border-dashed rounded-lg p-2 flex flex-col items-center justify-center relative ${
                    item.disease_type === 'GREEN_MOLD' ? 'border-rose-500 bg-rose-950/20' :
                    item.disease_type === 'WHITE_MOLD' ? 'border-amber-400 bg-amber-950/20' :
                    'border-emerald-400 bg-emerald-950/20'
                  }`}
                  style={{ width: '80%', height: '80%' }}
                >
                  <span className={`absolute -top-3 left-2 px-2 py-0.5 text-[9px] font-bold rounded text-slate-950 ${
                    item.disease_type === 'GREEN_MOLD' ? 'bg-rose-500' :
                    item.disease_type === 'WHITE_MOLD' ? 'bg-amber-400' : 'bg-emerald-400'
                  }`}>
                    {item.disease_type} ({(item.confidence * 100).toFixed(1)}%)
                  </span>
                  <Sparkles className="w-8 h-8 opacity-40 text-cyan-300" />
                  <span className="text-[10px] text-slate-400 mt-1 font-mono">{item.bbox.label}</span>
                </div>
              </div>

              {/* Tag Bệnh Lý */}
              <span className={`absolute top-2 right-2 z-20 text-[10px] font-extrabold px-2.5 py-1 rounded-full border shadow-md ${
                item.disease_type === 'GREEN_MOLD' ? 'bg-rose-950/90 text-rose-300 border-rose-500/50' :
                item.disease_type === 'WHITE_MOLD' ? 'bg-amber-950/90 text-amber-300 border-amber-500/50' :
                'bg-emerald-950/90 text-emerald-300 border-emerald-500/50'
              }`}>
                {item.disease_type === 'GREEN_MOLD' ? 'MỐC XANH' :
                 item.disease_type === 'WHITE_MOLD' ? 'MỐC TRẮNG' : 'KHỎE MẠNH'}
              </span>
            </div>

            {/* THÔNG TIN CHI TIẾT */}
            <div className="p-4 space-y-2">
              <h3 className="text-xs font-bold text-slate-100 line-clamp-1">{item.title}</h3>
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Độ tin cậy:</span>
                <span className="font-bold text-cyan-400">{(item.confidence * 100).toFixed(1)}%</span>
              </div>
              <p className="text-[10px] text-slate-500 font-mono">
                {item.camera_name} • {item.timestamp}
              </p>

              {/* Nút Phản Hồi Gán Nhãn Data Labelling */}
              <button
                onClick={() => setSelectedImage(item)}
                className="w-full mt-2 py-1.5 px-3 rounded-lg text-xs font-semibold bg-slate-800 text-cyan-300 hover:bg-cyan-950 hover:border-cyan-500/40 border border-slate-700 transition"
              >
                🏷️ Phản Hồi Gán Nhãn AI
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* MODAL PHẢN HỒI GÁN NHÃN DATA LABELLING (DỰ DÙNG CHO TRANSFER LEARNING) */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel max-w-md w-full p-6 space-y-4 border-cyan-500/50 neon-glow-cyan">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold text-slate-100 font-['Outfit']">
                BÁO CAO SAI SỐ AI & PHẢN HỒI GÁN NHÃN
              </h3>
              <button onClick={() => setSelectedImage(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <p className="text-xs text-slate-300">
              Gửi mẫu ảnh này về máy chủ PC Server (RTX 4060) để huấn luyện lại mô hình YOLO v8/v9:
            </p>

            <form onSubmit={handleSubmitFeedback} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Nhãn chuẩn chính xác:</label>
                <select
                  value={feedbackLabel}
                  onChange={(e) => setFeedbackLabel(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
                >
                  <option value="HEALTHY">Nấm Khỏe Mạnh (Healthy)</option>
                  <option value="GREEN_MOLD">Bệnh Mốc Xanh (Green Mold)</option>
                  <option value="WHITE_MOLD">Bệnh Mốc Trắng (White Mold)</option>
                  <option value="DEFORMED">Nấm Biến Dạng / Dị Dạng</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Ghi chú phản hồi:</label>
                <textarea
                  rows="3"
                  value={feedbackNote}
                  onChange={(e) => setFeedbackNote(e.target.value)}
                  placeholder="Ví dụ: AI nhận diện nhầm mốc xanh thành vết xước tai nấm..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-400 hover:bg-slate-700"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md"
                >
                  Gửi Về PC Server RTX 4060
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
