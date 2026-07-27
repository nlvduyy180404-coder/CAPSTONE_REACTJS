import React from 'react';
import { Users, Ticket, DollarSign, Building } from 'lucide-react';
import './AdminPages.css';

const AdminDashboard = () => {
  return (
    <div className="admin-page">
      <h1 className="page-title">Tổng quan Hệ thống</h1>
      
      <div className="dashboard-cards">
        <div className="card">
          <div className="card-icon">
            <DollarSign size={24} />
          </div>
          <div className="card-info">
            <h3>Tổng doanh thu</h3>
            <p>1,250,000,000 đ</p>
          </div>
        </div>

        <div className="card" style={{borderLeftColor: '#10b981'}}>
          <div className="card-icon" style={{backgroundColor: '#d1fae5', color: '#10b981'}}>
            <Ticket size={24} />
          </div>
          <div className="card-info">
            <h3>Số vé đã bán</h3>
            <p>15,430</p>
          </div>
        </div>

        <div className="card" style={{borderLeftColor: '#f59e0b'}}>
          <div className="card-icon" style={{backgroundColor: '#fef3c7', color: '#f59e0b'}}>
            <Users size={24} />
          </div>
          <div className="card-info">
            <h3>Thành viên</h3>
            <p>8,241</p>
          </div>
        </div>

        <div className="card" style={{borderLeftColor: '#8b5cf6'}}>
          <div className="card-icon" style={{backgroundColor: '#ede9fe', color: '#8b5cf6'}}>
            <Building size={24} />
          </div>
          <div className="card-info">
            <h3>Tổng số cụm rạp</h3>
            <p>12</p>
          </div>
        </div>
      </div>
      
      {/* Giả lập biểu đồ */}
      <div style={{marginTop: '2rem', background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)'}}>
        <h3 style={{marginBottom: '1rem', color: '#334155'}}>Doanh thu theo tháng</h3>
        <div style={{height: '250px', display: 'flex', alignItems: 'flex-end', gap: '2rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem'}}>
          {/* Cột biểu đồ giả lập */}
          <div style={{width: '10%', height: '40%', background: '#3b82f6', borderRadius: '4px 4px 0 0'}}></div>
          <div style={{width: '10%', height: '60%', background: '#3b82f6', borderRadius: '4px 4px 0 0'}}></div>
          <div style={{width: '10%', height: '50%', background: '#3b82f6', borderRadius: '4px 4px 0 0'}}></div>
          <div style={{width: '10%', height: '80%', background: '#3b82f6', borderRadius: '4px 4px 0 0'}}></div>
          <div style={{width: '10%', height: '70%', background: '#3b82f6', borderRadius: '4px 4px 0 0'}}></div>
          <div style={{width: '10%', height: '100%', background: '#3b82f6', borderRadius: '4px 4px 0 0'}}></div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
