import React, { useState } from 'react';
import { Edit, Trash2, Search, Plus } from 'lucide-react';
import './AdminPages.css';

const MOCK_USERS = [
  { id: 'US01', name: 'Nguyễn Văn A', email: 'nguyenvana@gmail.com', phone: '0901234567', type: 'QuanTri' },
  { id: 'US02', name: 'Trần Thị B', email: 'tranthib@gmail.com', phone: '0912345678', type: 'KhachHang' },
  { id: 'US03', name: 'Lê Văn C', email: 'levanc@gmail.com', phone: '0987654321', type: 'KhachHang' },
  { id: 'US04', name: 'Phạm Thị D', email: 'phamthid@gmail.com', phone: '0923456789', type: 'KhachHang' },
  { id: 'US05', name: 'Vũ Đức E', email: 'vuduce@gmail.com', phone: '0978123456', type: 'QuanTri' },
];

const AdminUsers = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="admin-page">
      <h1 className="page-title">Quản lý Người dùng</h1>
      
      <div className="actions-bar">
        <button className="btn-add">
          <Plus size={18} style={{marginRight: '0.25rem', display: 'inline-block', verticalAlign: 'text-bottom'}} /> 
          Thêm người dùng
        </button>
      </div>
      
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Nhập tài khoản hoặc họ tên..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn-search">
          <Search size={18} />
        </button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Họ tên</th>
              <th>Email</th>
              <th>Số điện thoại</th>
              <th>Loại người dùng</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_USERS.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td className="font-medium">{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <span className={`badge ${user.type === 'QuanTri' ? 'admin' : 'user'}`}>
                    {user.type === 'QuanTri' ? 'Quản trị' : 'Khách hàng'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-icon text-blue"><Edit size={18} /></button>
                    <button className="btn-icon text-red"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
