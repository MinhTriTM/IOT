'use client';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function HistoryPage() {
  const historyData = {
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
    datasets: [
      {
        label: 'Nhiệt độ (°C)',
        data: [22, 21, 25, 29, 28, 24],
        borderColor: '#00f2fe',
        backgroundColor: 'rgba(0, 242, 254, 0.1)',
        tension: 0.4,
        yAxisID: 'y'
      },
      {
        label: 'Độ ẩm (%)',
        data: [90, 92, 85, 75, 80, 88],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        yAxisID: 'y1'
      }
    ]
  };

  const forecastData = {
    labels: ['Hôm nay', 'Ngày +1', 'Ngày +2', 'Ngày +3'],
    datasets: [
      {
        label: 'Nguy cơ bùng phát Mốc Xanh (%)',
        data: [15, 30, 65, 80],
        borderColor: '#f43f5e',
        backgroundColor: 'rgba(244, 63, 94, 0.2)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    color: '#94a3b8',
    plugins: {
      legend: { labels: { color: '#e2e8f0' } }
    },
    scales: {
      x: { grid: { color: '#1e293b' }, ticks: { color: '#94a3b8' } },
      y: { type: 'linear', display: true, position: 'left', grid: { color: '#1e293b' }, ticks: { color: '#00f2fe' } },
      y1: { type: 'linear', display: true, position: 'right', grid: { drawOnChartArea: false }, ticks: { color: '#10b981' } }
    }
  };

  const forecastOptions = {
    responsive: true,
    maintainAspectRatio: false,
    color: '#94a3b8',
    plugins: {
      legend: { labels: { color: '#e2e8f0' } }
    },
    scales: {
      x: { grid: { color: '#1e293b' }, ticks: { color: '#94a3b8' } },
      y: { min: 0, max: 100, grid: { color: '#1e293b' }, ticks: { color: '#f43f5e' } }
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-['Outfit']">
        Lịch Sử & Dự Báo (AI Forecasting)
      </h1>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="glass-panel p-5 border-cyan-500/20 h-[450px] flex flex-col">
          <h3 className="font-bold text-slate-200 mb-4">Lịch Sử Biến Thiên Vi Khí Hậu (24h)</h3>
          <div className="flex-1 w-full">
            <Line data={historyData} options={options} />
          </div>
        </div>

        <div className="glass-panel p-5 border-rose-500/20 h-[450px] flex flex-col">
          <h3 className="font-bold text-slate-200 mb-4 flex items-center">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping mr-2"></span>
            AI Dự Báo Cảnh Báo Rủi Ro (4 Ngày Tới)
          </h3>
          <div className="flex-1 w-full relative">
            <Line data={forecastData} options={forecastOptions} />
          </div>
          <p className="text-xs text-rose-400 mt-4 bg-rose-500/10 p-3 rounded-xl border border-rose-500/20">
            Dựa trên chuỗi độ ẩm cao liên tục, mô hình LSTM dự báo 80% mốc xanh sẽ bùng phát vào Ngày +3. Cần giảm độ ẩm môi trường xuống 70% từ ngày mai.
          </p>
        </div>
      </div>
    </div>
  );
}
