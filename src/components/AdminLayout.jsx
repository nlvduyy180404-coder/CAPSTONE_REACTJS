import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, Navigate } from 'react-router-dom';
import { Users, Film, Clock, LayoutDashboard, MapPin, LogOut } from 'lucide-react';
import './AdminLayout.css';
import { layNguoiDungTuLocal, xoaNguoiDungKhoiLocal } from '../services/constant';

const AdminLayout = () => {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const nguoiDung = layNguoiDungTuLocal();

  const handleLogout = () => {
    xoaNguoiDungKhoiLocal();
    navigate('/');
  };

  // Protect Admin Route
  if (!nguoiDung || nguoiDung.maLoaiNguoiDung !== 'QuanTri') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-logo group">
          <div 
            className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.5)] transition-transform group-hover:rotate-12 cursor-pointer flex-shrink-0"
            onClick={() => setIsCollapsed(!isCollapsed)}
            title="Thu gọn / Mở rộng"
          >
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
            </svg>
          </div>
          <h2 className="cursor-pointer whitespace-nowrap overflow-hidden transition-all duration-300" onClick={() => navigate('/')}>
            <span className="logo-highlight">CYBER</span>MOVIE
          </h2>
        </div>
        
        <nav className="sidebar-nav">
          <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/admin/users" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Users size={20} />
            <span>Người dùng</span>
          </NavLink>
          
          <NavLink to="/admin/films" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Film size={20} />
            <span>Phim</span>
          </NavLink>
          
          <NavLink to="/admin/cinemas" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <MapPin size={20} />
            <span>Cụm rạp</span>
          </NavLink>

          <NavLink to="/admin/showtimes" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Clock size={20} />
            <span>Lịch chiếu</span>
          </NavLink>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-wrapper">
        <header className="top-header">
          <div className="user-profile">
            <div className="flex items-center gap-3">
              <div className="avatar uppercase bg-gradient-to-br from-orange-500 to-amber-500 text-white font-bold flex items-center justify-center w-10 h-10 rounded-full shadow-lg">
                {nguoiDung?.hoTen?.charAt(0) || 'A'}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white line-clamp-1">{nguoiDung?.hoTen || 'Quản Trị Viên'}</span>
                <span className="text-xs font-medium text-orange-400">Admin / {nguoiDung?.taiKhoan || 'Hệ Thống'}</span>
              </div>
            </div>
            <div className="w-px h-8 bg-white/10 mx-2"></div>
            <button className="btn-logout flex items-center gap-2 group" onClick={handleLogout}>
              <LogOut size={18} className="group-hover:text-red-400 transition-colors" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </header>

        <div className="content-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
