import React from 'react';
import { Users, Ticket, DollarSign, Building } from 'lucide-react';
import './AdminPages.css';

const AdminDashboard = () => {
  return (
    <div className="admin-page">
      <h1 className="page-title">Tổng quan Hệ thống</h1>
      
      <div className="dashboard-cards">
        <div className="card">
          <div className="card-icon text-orange-500 bg-orange-500/10">
            <DollarSign size={26} />
          </div>
          <div className="card-info">
            <h3>Tổng doanh thu</h3>
            <p className="text-orange-400">1.25B đ</p>
          </div>
        </div>

        <div className="card" style={{borderLeftColor: '#34d399'}}>
          <div className="card-icon" style={{backgroundColor: 'rgba(52, 211, 153, 0.1)', color: '#34d399'}}>
            <Ticket size={26} />
          </div>
          <div className="card-info">
            <h3>Số vé đã bán</h3>
            <p>15,430</p>
          </div>
        </div>

        <div className="card" style={{borderLeftColor: '#fcd34d'}}>
          <div className="card-icon" style={{backgroundColor: 'rgba(252, 211, 77, 0.1)', color: '#fcd34d'}}>
            <Users size={26} />
          </div>
          <div className="card-info">
            <h3>Thành viên mới</h3>
            <p>8,241</p>
          </div>
        </div>

        <div className="card" style={{borderLeftColor: '#c084fc'}}>
          <div className="card-icon" style={{backgroundColor: 'rgba(192, 132, 252, 0.1)', color: '#c084fc'}}>
            <Building size={26} />
          </div>
          <div className="card-info">
            <h3>Tổng số cụm rạp</h3>
            <p>12</p>
          </div>
        </div>
      </div>
      
      {/* Giả lập biểu đồ */}
      <div className="glass-panel p-8 rounded-3xl border border-white/5 relative overflow-hidden mt-8 bg-[#0b0b1a]/60">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="relative z-10">
          <h3 className="text-lg font-bold text-gray-300 mb-6 uppercase tracking-wide">Doanh thu theo tháng (VNĐ)</h3>
          
          <div className="h-64 flex items-end gap-6 border-b border-white/10 pb-4 relative">
            {/* Grid lines (giả lập) */}
            <div className="absolute top-0 w-full h-[1px] bg-white/5"></div>
            <div className="absolute top-1/4 w-full h-[1px] bg-white/5"></div>
            <div className="absolute top-2/4 w-full h-[1px] bg-white/5"></div>
            <div className="absolute top-3/4 w-full h-[1px] bg-white/5"></div>
            
            {/* Cột biểu đồ giả lập */}
            <div className="flex-1 h-full flex flex-col justify-end items-center group">
              <div className="w-full bg-gradient-to-t from-orange-600/40 to-orange-400/80 rounded-t-md relative transition-all duration-300 group-hover:from-orange-500/60 group-hover:to-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.2)]" style={{height: '40%'}}>
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs font-bold text-orange-300 transition-opacity bg-black/50 px-2 py-1 rounded">250M</span>
              </div>
              <span className="text-xs text-gray-500 mt-4 font-medium uppercase tracking-wider">T1</span>
            </div>
            <div className="flex-1 h-full flex flex-col justify-end items-center group">
              <div className="w-full bg-gradient-to-t from-orange-600/40 to-orange-400/80 rounded-t-md relative transition-all duration-300 group-hover:from-orange-500/60 group-hover:to-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.2)]" style={{height: '60%'}}>
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs font-bold text-orange-300 transition-opacity bg-black/50 px-2 py-1 rounded">400M</span>
              </div>
              <span className="text-xs text-gray-500 mt-4 font-medium uppercase tracking-wider">T2</span>
            </div>
            <div className="flex-1 h-full flex flex-col justify-end items-center group">
              <div className="w-full bg-gradient-to-t from-orange-600/40 to-orange-400/80 rounded-t-md relative transition-all duration-300 group-hover:from-orange-500/60 group-hover:to-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.2)]" style={{height: '50%'}}>
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs font-bold text-orange-300 transition-opacity bg-black/50 px-2 py-1 rounded">350M</span>
              </div>
              <span className="text-xs text-gray-500 mt-4 font-medium uppercase tracking-wider">T3</span>
            </div>
            <div className="flex-1 h-full flex flex-col justify-end items-center group">
              <div className="w-full bg-gradient-to-t from-amber-600/40 to-amber-400/80 rounded-t-md relative transition-all duration-300 group-hover:from-amber-500/60 group-hover:to-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]" style={{height: '80%'}}>
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs font-bold text-amber-300 transition-opacity bg-black/50 px-2 py-1 rounded">800M</span>
              </div>
              <span className="text-xs text-amber-500 mt-4 font-bold uppercase tracking-wider">T4</span>
            </div>
            <div className="flex-1 h-full flex flex-col justify-end items-center group">
              <div className="w-full bg-gradient-to-t from-orange-600/40 to-orange-400/80 rounded-t-md relative transition-all duration-300 group-hover:from-orange-500/60 group-hover:to-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.2)]" style={{height: '70%'}}>
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs font-bold text-orange-300 transition-opacity bg-black/50 px-2 py-1 rounded">650M</span>
              </div>
              <span className="text-xs text-gray-500 mt-4 font-medium uppercase tracking-wider">T5</span>
            </div>
            <div className="flex-1 h-full flex flex-col justify-end items-center group">
              <div className="w-full bg-gradient-to-t from-orange-600/40 to-orange-400/80 rounded-t-md relative transition-all duration-300 group-hover:from-orange-500/60 group-hover:to-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.2)]" style={{height: '95%'}}>
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs font-bold text-orange-300 transition-opacity bg-black/50 px-2 py-1 rounded">1.1B</span>
              </div>
              <span className="text-xs text-gray-500 mt-4 font-medium uppercase tracking-wider">T6</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
