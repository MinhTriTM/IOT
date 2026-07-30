"use client";
import React, { useState, useEffect } from 'react';
import { 
  Home, Settings, BarChart2, Activity, Plus, Wind, Droplets, Thermometer, 
  Sun, User, LogOut, Lock, Mail, Server, Cpu, Database, Network, Power,
  ChevronRight, Sprout, Bug, Calendar, Clock, AlertTriangle
} from 'lucide-react';

export default function MushroomMasterDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedFarm, setSelectedFarm] = useState(null);

  // Fake Data State
  const [farms, setFarms] = useState([
    {
      id: 1, name: "Nhà Nấm Bào Ngư #1", size: "150m2", type: "Bào Ngư Xám",
      stage: "Trưởng thành", startDate: "2026-06-01",
      stats: { total: 5000, young: 1000, big: 3500, old: 450, broken: 50 },
      env: { temp: 28.5, hum: 82, co2: 600, light: 150 },
      devices: { fan: true, mist: false, ac: true, light: false, uv: false },
      connect: { firebase: "Connected", blynk: "Online", jetson: "Active" }
    },
    {
      id: 2, name: "Nhà Nấm Linh Chi VIP", size: "200m2", type: "Linh Chi Đỏ",
      stage: "Đang ươm", startDate: "2026-07-10",
      stats: { total: 10000, young: 9500, big: 0, old: 0, broken: 500 },
      env: { temp: 24.0, hum: 90, co2: 800, light: 50 },
      devices: { fan: false, mist: true, ac: true, light: true, uv: false },
      connect: { firebase: "Connected", blynk: "Offline", jetson: "Active" }
    }
  ]);

  // Auth Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full p-8 bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/50">
              <Sprout className="w-10 h-10 text-green-400" />
            </div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-600">
              MushroomOS
            </h1>
            <p className="text-slate-400 mt-2">Enterprise IoT Farm Management</p>
          </div>
          <div className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
              <input type="email" placeholder="Email / Username" defaultValue="admin@farm.com" className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-slate-200 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all" />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
              <input type="password" placeholder="Password" defaultValue="password" className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-slate-200 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all" />
            </div>
            <button onClick={() => setIsAuthenticated(true)} className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-green-500/30 transition-all transform hover:scale-[1.02]">
              Đăng Nhập Hệ Thống
            </button>
            <div className="text-center mt-4">
              <a href="#" className="text-sm text-green-400 hover:text-green-300">Đăng ký tài khoản mới</a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Tabs
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab farms={farms} setActiveTab={setActiveTab} setSelectedFarm={setSelectedFarm} />;
      case 'farm_detail':
        return <FarmDetailTab farm={selectedFarm} onBack={() => setActiveTab('overview')} />;
      case 'automation':
        return <AutomationTab />;
      case 'history':
        return <HistoryTab />;
      case 'profile':
        return <ProfileTab />;
      default:
        return <OverviewTab farms={farms} setActiveTab={setActiveTab} setSelectedFarm={setSelectedFarm} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col md:flex-row overflow-hidden">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-slate-900/80 backdrop-blur-md border-r border-slate-800 flex flex-col h-screen shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center border border-green-500/30">
            <Sprout className="w-6 h-6 text-green-400" />
          </div>
          <h1 className="text-xl font-bold text-white tracking-wide">MushroomOS</h1>
        </div>
        <div className="flex-1 px-4 space-y-2 overflow-y-auto">
          <NavItem icon={<Home />} label="Tổng quan" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          {selectedFarm && (
            <NavItem icon={<Server />} label={`Chi tiết: ${selectedFarm.name}`} active={activeTab === 'farm_detail'} onClick={() => setActiveTab('farm_detail')} />
          )}
          <NavItem icon={<Activity />} label="Thiết lập Tự động" active={activeTab === 'automation'} onClick={() => setActiveTab('automation')} />
          <NavItem icon={<BarChart2 />} label="Lịch sử & Dự báo" active={activeTab === 'history'} onClick={() => setActiveTab('history')} />
          <NavItem icon={<User />} label="Thông tin Vườn" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
        </div>
        <div className="p-4 border-t border-slate-800">
          <button onClick={() => setIsAuthenticated(false)} className="flex items-center gap-3 text-slate-400 hover:text-red-400 transition-colors w-full px-4 py-2 rounded-lg hover:bg-slate-800/50">
            <LogOut className="w-5 h-5" />
            <span>Đăng xuất</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 h-screen overflow-y-auto bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 p-6 md:p-8">
        {renderContent()}
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// COMPONENTS
// ----------------------------------------------------------------------

function NavItem({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        active 
        ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/10 text-green-400 border border-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.1)]' 
        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
      }`}
    >
      {React.cloneElement(icon, { className: 'w-5 h-5' })}
      <span className="font-medium">{label}</span>
    </button>
  );
}

function OverviewTab({ farms, setActiveTab, setSelectedFarm }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Tổng quan Hệ thống</h2>
          <p className="text-slate-400 mt-1">Giám sát {farms.length} nhà nấm đang hoạt động</p>
        </div>
        <button className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-slate-950 font-semibold px-4 py-2 rounded-xl transition-all">
          <Plus className="w-5 h-5" /> Tạo nhà nấm mới
        </button>
      </div>

      {/* Tóm tắt */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Tổng số nhà nấm" value={farms.length} icon={<Home className="text-blue-400" />} />
        <StatCard title="Tổng số phôi" value="15,000" icon={<Sprout className="text-green-400" />} />
        <StatCard title="Thiết bị Online" value="18/20" icon={<Network className="text-emerald-400" />} />
        <StatCard title="Cảnh báo hỏng" value="550" icon={<AlertTriangle className="text-yellow-400" />} />
      </div>

      {/* Danh sách nhà nấm */}
      <h3 className="text-xl font-semibold text-slate-200 border-b border-slate-800 pb-2">Danh sách Quản lý</h3>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {farms.map(farm => (
          <div key={farm.id} className="bg-slate-800/40 backdrop-blur-md border border-slate-700/50 p-6 rounded-2xl hover:border-green-500/30 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors">{farm.name}</h4>
                <div className="flex items-center gap-2 text-sm text-slate-400 mt-1">
                  <span className="px-2 py-0.5 bg-slate-700 rounded-md">{farm.type}</span>
                  <span>•</span>
                  <span>{farm.size}</span>
                  <span>•</span>
                  <span>Vụ: {farm.startDate}</span>
                </div>
              </div>
              <button 
                onClick={() => { setSelectedFarm(farm); setActiveTab('farm_detail'); }}
                className="p-2 bg-slate-700/50 hover:bg-green-500/20 text-slate-300 hover:text-green-400 rounded-lg transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
                <Thermometer className="w-5 h-5 text-orange-400 mx-auto mb-1" />
                <div className="text-lg font-bold text-white">{farm.env.temp}°C</div>
              </div>
              <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
                <Droplets className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                <div className="text-lg font-bold text-white">{farm.env.hum}%</div>
              </div>
              <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
                <Wind className="w-5 h-5 text-teal-400 mx-auto mb-1" />
                <div className="text-lg font-bold text-white">{farm.env.co2} ppm</div>
              </div>
            </div>

            <div className="flex gap-2 text-xs">
              <span className={`px-2 py-1 rounded-md ${farm.connect.firebase === 'Connected' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>Firebase: {farm.connect.firebase}</span>
              <span className={`px-2 py-1 rounded-md ${farm.connect.blynk === 'Online' ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-700 text-slate-400'}`}>Blynk: {farm.connect.blynk}</span>
              <span className="px-2 py-1 rounded-md bg-purple-500/10 text-purple-400">AI Jetson: {farm.connect.jetson}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FarmDetailTab({ farm, onBack }) {
  if (!farm) return null;

  return (
    <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300">
          <ChevronRight className="w-5 h-5 rotate-180" />
        </button>
        <div>
          <h2 className="text-3xl font-bold text-white">{farm.name}</h2>
          <p className="text-slate-400">Chi tiết nhà nấm và điều khiển thiết bị IoT</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cột 1: Thông tin phôi nấm */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Sprout className="w-5 h-5 text-green-400" /> Trạng thái Vòng Đời</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-slate-900/50 rounded-xl">
                <span className="text-slate-400">Tổng phôi:</span>
                <span className="text-xl font-bold text-white">{farm.stats.total}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
                  <div className="text-xs text-slate-400 mb-1">Phôi Non</div>
                  <div className="text-lg font-bold text-blue-400">{farm.stats.young}</div>
                </div>
                <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
                  <div className="text-xs text-slate-400 mb-1">Trưởng thành</div>
                  <div className="text-lg font-bold text-green-400">{farm.stats.big}</div>
                </div>
                <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
                  <div className="text-xs text-slate-400 mb-1">Giai đoạn Già</div>
                  <div className="text-lg font-bold text-yellow-400">{farm.stats.old}</div>
                </div>
                <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/20">
                  <div className="text-xs text-red-400/70 mb-1 flex items-center gap-1"><Bug className="w-3 h-3"/> Nhiễm bệnh</div>
                  <div className="text-lg font-bold text-red-400">{farm.stats.broken}</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50">
             <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Database className="w-5 h-5 text-blue-400" /> Connectors</h3>
             <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div><span className="text-slate-300">Firebase RTDB</span></div>
                  <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-md">Live</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div><span className="text-slate-300">Blynk App</span></div>
                  <span className="text-xs px-2 py-1 bg-blue-500/20 text-blue-400 rounded-md">Syncing</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-purple-500"></div><span className="text-slate-300">Jetson Orin (AI Vision)</span></div>
                  <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-400 rounded-md">Analyzing</span>
                </div>
             </div>
          </div>
        </div>

        {/* Cột 2: Điều khiển thiết bị & Chỉ số */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             <EnvCard icon={<Thermometer className="text-orange-400"/>} title="Nhiệt độ" value={`${farm.env.temp}°C`} target="25-28°C" />
             <EnvCard icon={<Droplets className="text-blue-400"/>} title="Độ ẩm" value={`${farm.env.hum}%`} target="80-90%" />
             <EnvCard icon={<Wind className="text-teal-400"/>} title="CO2" value={`${farm.env.co2} ppm`} target="<800 ppm" />
             <EnvCard icon={<Sun className="text-yellow-400"/>} title="Ánh sáng" value={`${farm.env.light} Lux`} target="200-400" />
          </div>

          <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2"><Power className="w-5 h-5 text-emerald-400" /> Điều khiển Thiết Bị (Manual Mode)</h3>
              <button className="text-sm bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-lg text-slate-200 transition-colors">
                <Plus className="w-4 h-4 inline-block mr-1" /> Thêm thiết bị
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
               <DeviceControl name="Quạt Thông Gió" type="fan" active={farm.devices.fan} />
               <DeviceControl name="Hệ Thống Phun Sương" type="mist" active={farm.devices.mist} />
               <DeviceControl name="Máy Lạnh Inverter" type="ac" active={farm.devices.ac} />
               <DeviceControl name="Đèn Quang Hợp" type="light" active={farm.devices.light} />
               <DeviceControl name="Đèn Diệt Khuẩn UV" type="uv" active={farm.devices.uv} warning />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AutomationTab() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div>
          <h2 className="text-3xl font-bold text-white">Thiết lập Môi trường Tự động</h2>
          <p className="text-slate-400">Cấu hình luật Logic để tự động kích hoạt thiết bị khi chỉ số vượt ngưỡng</p>
        </div>

        <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50">
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-lg font-semibold text-white">Danh sách Logic Rules</h3>
             <button className="bg-green-500 hover:bg-green-400 text-slate-950 font-semibold px-4 py-2 rounded-xl transition-all">Tạo Rule Mới</button>
          </div>
          
          <div className="space-y-4">
             <RuleCard 
                condition="NẾU Nhiệt độ > 30°C VÀ Độ ẩm < 75%" 
                action="THÌ Bật Quạt Thông Gió VÀ Bật Phun Sương" 
                status="active" 
             />
             <RuleCard 
                condition="NẾU CO2 > 1000 ppm" 
                action="THÌ Bật Quạt Thông Gió VÀ Mở Servo Cửa Sổ" 
                status="active" 
             />
             <RuleCard 
                condition="NẾU Thời gian từ 22:00 đến 04:00" 
                action="THÌ Tắt Đèn Quang Hợp VÀ Bật Đèn UV (30 phút)" 
                status="inactive" 
             />
          </div>
        </div>
    </div>
  );
}

function HistoryTab() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold text-white">Lịch sử & Phân tích Dự báo (AI)</h2>
        <p className="text-slate-400">Dữ liệu phân tích chuỗi thời gian và AI Prediction</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 h-80 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-4">Biểu đồ Nhiệt độ / Độ ẩm (24h)</h3>
          <div className="flex-1 border border-slate-700/30 rounded-xl relative overflow-hidden bg-slate-900/50 flex items-end px-4 gap-2">
            {/* Fake Chart bars */}
            {[40, 50, 45, 60, 70, 65, 80, 85, 90, 75, 60, 50].map((h, i) => (
              <div key={i} className="flex-1 bg-gradient-to-t from-blue-600/50 to-teal-400/50 rounded-t-sm" style={{height: `${h}%`}}></div>
            ))}
            <div className="absolute top-4 right-4 text-xs text-slate-500">Dữ liệu giả lập mô tả biểu đồ</div>
          </div>
        </div>

        <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 h-80 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Cpu className="w-5 h-5 text-purple-400"/> AI Dự báo Sản lượng</h3>
          <div className="flex-1 border border-slate-700/30 rounded-xl relative overflow-hidden bg-slate-900/50 p-4">
             <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-700/50 pb-2">
                  <span className="text-slate-400">Mô hình dự báo:</span>
                  <span className="text-emerald-400 font-mono">Jetson YOLOv8 + LSTM</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-700/50 pb-2">
                  <span className="text-slate-400">Dự kiến thu hoạch (Tuần tới):</span>
                  <span className="text-white font-bold">~150 kg (Đạt 92% độ tin cậy)</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-700/50 pb-2">
                  <span className="text-slate-400">Cảnh báo rủi ro:</span>
                  <span className="text-yellow-400">Nguy cơ mốc xanh (Tỷ lệ 15%) do độ ẩm duy trì >95% đêm qua.</span>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50">
          <h3 className="text-lg font-semibold text-white mb-4">Bảng Chỉ Số Lịch Sử (Log Table)</h3>
          <div className="overflow-x-auto">
             <table className="w-full text-left text-sm text-slate-300">
               <thead className="bg-slate-900/80 text-slate-400">
                 <tr>
                   <th className="p-3 rounded-tl-lg">Thời gian</th>
                   <th className="p-3">Nhà Nấm</th>
                   <th className="p-3">Nhiệt độ</th>
                   <th className="p-3">Độ ẩm</th>
                   <th className="p-3">CO2</th>
                   <th className="p-3 rounded-tr-lg">Sự kiện kích hoạt</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-800/50">
                 <tr className="hover:bg-slate-800/50">
                   <td className="p-3">2026-07-24 12:45</td>
                   <td className="p-3">Nhà Nấm Bào Ngư #1</td>
                   <td className="p-3 text-orange-400">28.5°C</td>
                   <td className="p-3 text-blue-400">82%</td>
                   <td className="p-3">600 ppm</td>
                   <td className="p-3"><span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-md text-xs">Auto: Bật Quạt</span></td>
                 </tr>
                 <tr className="hover:bg-slate-800/50">
                   <td className="p-3">2026-07-24 12:30</td>
                   <td className="p-3">Nhà Nấm Bào Ngư #1</td>
                   <td className="p-3 text-orange-400">29.1°C</td>
                   <td className="p-3 text-blue-400">75%</td>
                   <td className="p-3">610 ppm</td>
                   <td className="p-3">-</td>
                 </tr>
               </tbody>
             </table>
          </div>
      </div>
    </div>
  );
}

function ProfileTab() {
  return (
    <div className="max-w-3xl space-y-6 animate-in fade-in duration-500">
       <div>
          <h2 className="text-3xl font-bold text-white">Thông tin Chủ Vườn</h2>
          <p className="text-slate-400">Quản lý hồ sơ cá nhân và cấu hình hệ thống tổng thể</p>
        </div>
        
        <div className="bg-slate-800/40 p-8 rounded-2xl border border-slate-700/50 flex flex-col md:flex-row gap-8 items-center md:items-start">
           <div className="w-32 h-32 bg-slate-700 rounded-full flex items-center justify-center border-4 border-slate-600 shrink-0 relative overflow-hidden">
             <User className="w-16 h-16 text-slate-400" />
           </div>
           <div className="flex-1 space-y-4 w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                   <label className="text-xs text-slate-500 block mb-1">Họ và tên</label>
                   <input type="text" defaultValue="Nguyễn Nam" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:border-green-500 outline-none" />
                 </div>
                 <div>
                   <label className="text-xs text-slate-500 block mb-1">Số điện thoại</label>
                   <input type="text" defaultValue="0987654321" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:border-green-500 outline-none" />
                 </div>
                 <div className="md:col-span-2">
                   <label className="text-xs text-slate-500 block mb-1">Địa chỉ Nông trại (Farm Location)</label>
                   <input type="text" defaultValue="Đại học Công nghiệp Hà Nội, Bắc Từ Liêm, Hà Nội" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:border-green-500 outline-none" />
                 </div>
              </div>
              <button className="bg-green-500 hover:bg-green-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl transition-all mt-4">
                Lưu Thay Đổi
              </button>
           </div>
        </div>
    </div>
  );
}

// Helper UI Components
function StatCard({ title, value, icon }) {
  return (
    <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-700/50 flex items-center gap-4">
      <div className="p-3 bg-slate-900/50 rounded-xl border border-slate-700/50">
        {icon}
      </div>
      <div>
        <p className="text-sm text-slate-400">{title}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
}

function EnvCard({ icon, title, value, target }) {
  return (
    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-slate-800 rounded-lg">{icon}</div>
        <div>
          <p className="text-xs text-slate-400">{title}</p>
          <p className="text-lg font-bold text-white">{value}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-[10px] text-slate-500">Mục tiêu</p>
        <p className="text-xs font-mono text-emerald-400">{target}</p>
      </div>
    </div>
  );
}

function DeviceControl({ name, type, active, warning }) {
  const [isOn, setIsOn] = useState(active);
  
  return (
    <div className={`p-4 rounded-xl border transition-all ${isOn ? 'bg-green-500/10 border-green-500/30' : 'bg-slate-900/50 border-slate-700/50'}`}>
       <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isOn ? 'bg-green-400 shadow-[0_0_8px_#4ade80]' : 'bg-slate-600'}`}></div>
            <span className="font-semibold text-slate-200">{name}</span>
            {warning && <AlertTriangle className="w-4 h-4 text-yellow-500 ml-1" />}
          </div>
          <button 
            onClick={() => setIsOn(!isOn)}
            className={`w-12 h-6 rounded-full relative transition-colors ${isOn ? 'bg-green-500' : 'bg-slate-700'}`}
          >
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${isOn ? 'left-7' : 'left-1'}`}></div>
          </button>
       </div>
       <div className="text-xs text-slate-400 flex justify-between">
         <span>Trạng thái: {isOn ? 'Đang chạy' : 'Đã tắt'}</span>
         <span className="text-slate-500">Manual</span>
       </div>
    </div>
  );
}

function RuleCard({ condition, action, status }) {
  return (
    <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50 flex flex-col md:flex-row justify-between md:items-center gap-4">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded">NẾU</span>
          <span className="text-sm text-slate-300">{condition.replace('NẾU ', '')}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-2 py-0.5 bg-green-500/20 text-green-400 rounded">THÌ</span>
          <span className="text-sm text-slate-300">{action.replace('THÌ ', '')}</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
         <span className={`text-xs px-2 py-1 rounded-md ${status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>
           {status === 'active' ? 'Active' : 'Disabled'}
         </span>
         <button className="text-slate-400 hover:text-white p-2 bg-slate-800 rounded-lg"><Settings className="w-4 h-4"/></button>
      </div>
    </div>
  );
}
