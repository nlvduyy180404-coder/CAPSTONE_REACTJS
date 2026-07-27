import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Users, Film, Clock, LayoutDashboard, MapPin } from 'lucide-react';
import './AdminLayout.css';

const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h2>CYBERLEARN</h2>
        </div>
        
        <nav className="sidebar-nav">
          <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/admin/users" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Users size={20} />
            <span>Users</span>
          </NavLink>
          
          <NavLink to="/admin/films" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Film size={20} />
            <span>Films</span>
          </NavLink>
          
          <NavLink to="/admin/cinemas" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <MapPin size={20} />
            <span>Cinemas</span>
          </NavLink>

          <NavLink to="/admin/showtimes" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Clock size={20} />
            <span>Showtimes</span>
          </NavLink>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="main-wrapper">
        <header className="top-header">
          <div className="user-profile">
            <div className="avatar">A</div>
            <button className="btn-logout" onClick={handleLogout}>
              Đăng xuất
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
