'use client';
import { Plus, Edit2, Play, Pause, PowerOff } from 'lucide-react';

export default function AutomationsPage() {
  const rules = [
    { id: 'R01', target: 'Nhà Nấm 01', condition: 'Nhiệt độ > 28°C', action: 'Bật Máy Lạnh, Bật Phun Sương', status: 'Running' },
    { id: 'R02', target: 'Toàn bộ', condition: 'Độ ẩm < 75%', action: 'Bật Phun Sương 5p', status: 'Running' },
    { id: 'R03', target: 'Nhà Nấm 02', condition: 'CO2 > 800ppm', action: 'Bật Quạt Hút', status: 'Paused' },
    { id: 'R04', target: 'Toàn bộ', condition: 'AI: Phát hiện Mốc', action: 'Bật UV, Gửi SMS Cảnh Báo', status: 'Overridden' },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-['Outfit']">
            Kịch Bản Tự Động Hóa (IFTTT)
          </h1>
          <p className="text-slate-400 text-sm mt-1">Hệ thống phản ứng thông minh dựa trên Sensor & AI</p>
        </div>
        <button className="flex items-center px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 font-semibold rounded-xl hover:bg-cyan-500/30 transition-all shadow-[0_0_10px_rgba(0,242,254,0.2)]">
          <Plus className="w-5 h-5 mr-2" /> Tạo Luật Mới
        </button>
      </div>

      <div className="glass-panel overflow-hidden border-cyan-500/20">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/50 text-slate-300 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">ID</th>
                <th className="p-4 font-semibold">Áp Dụng</th>
                <th className="p-4 font-semibold">Điều Kiện (IF)</th>
                <th className="p-4 font-semibold">Hành Động (THEN)</th>
                <th className="p-4 font-semibold">Trạng Thái</th>
                <th className="p-4 font-semibold text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-sm">
              {rules.map((rule) => (
                <tr key={rule.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="p-4 text-cyan-400 font-mono font-bold">{rule.id}</td>
                  <td className="p-4 text-slate-200">{rule.target}</td>
                  <td className="p-4 text-amber-300 font-medium">{rule.condition}</td>
                  <td className="p-4 text-emerald-400">{rule.action}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${
                      rule.status === 'Running' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                      rule.status === 'Paused' ? 'bg-slate-700/50 text-slate-400 border-slate-600' :
                      'bg-rose-500/10 text-rose-400 border-rose-500/30'
                    }`}>
                      {rule.status === 'Running' && <Play className="w-3 h-3 mr-1" />}
                      {rule.status === 'Paused' && <Pause className="w-3 h-3 mr-1" />}
                      {rule.status === 'Overridden' && <PowerOff className="w-3 h-3 mr-1" />}
                      {rule.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-cyan-400 transition-colors bg-slate-800 rounded-lg">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
