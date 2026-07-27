import React, { useState } from 'react';
import { Edit, Trash2, Search, Plus } from 'lucide-react';
import './AdminPages.css';

const MOCK_CINEMAS = [
  { id: 'CN01', logo: 'CGV', name: 'CGV Sư Vạn Hạnh', address: 'Tầng 6 Vạn Hạnh Mall, Q.10', rooms: 7 },
  { id: 'CN02', logo: 'CGV', name: 'CGV Pearl Plaza', address: 'Tầng 5 Pearl Plaza, Q.Bình Thạnh', rooms: 5 },
  { id: 'CN03', logo: 'BHD', name: 'BHD Star Thảo Điền', address: 'Tầng 5 Vincom Mega Mall Thảo Điền', rooms: 6 },
  { id: 'CN04', logo: 'Lotte', name: 'Lotte Cinema Gò Vấp', address: 'Tầng 3 Lotte Mart Gò Vấp', rooms: 4 },
  { id: 'CN05', logo: 'Galaxy', name: 'Galaxy Nguyễn Du', address: '116 Nguyễn Du, Q.1', rooms: 5 },
];

const AdminCinemas = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const getLogoColor = (logo) => {
    switch(logo) {
      case 'CGV': return { bg: '#fee2e2', color: '#ef4444' };
      case 'BHD': return { bg: '#dcfce7', color: '#22c55e' };
      case 'Lotte': return { bg: '#fef9c3', color: '#eab308' };
      case 'Galaxy': return { bg: '#e0e7ff', color: '#6366f1' };
      default: return { bg: '#f1f5f9', color: '#64748b' };
    }
  };

  return (
    <div className="admin-page">
      <h1 className="page-title">Quản lý Cụm Rạp</h1>
      
      <div className="actions-bar">
        <button className="btn-add">
          <Plus size={18} style={{marginRight: '0.25rem', display: 'inline-block', verticalAlign: 'text-bottom'}} /> 
          Thêm cụm rạp
        </button>
      </div>
      
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Nhập tên rạp..." 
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
              <th>Hệ thống</th>
              <th>Tên cụm rạp</th>
              <th>Địa chỉ</th>
              <th>Số phòng chiếu</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_CINEMAS.map(cinema => {
              const { bg, color } = getLogoColor(cinema.logo);
              return (
                <tr key={cinema.id}>
                  <td>
                    <span style={{
                      backgroundColor: bg, 
                      color: color, 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '4px',
                      fontWeight: 700
                    }}>
                      {cinema.logo}
                    </span>
                  </td>
                  <td className="font-medium text-blue">{cinema.name}</td>
                  <td>{cinema.address}</td>
                  <td>{cinema.rooms} phòng</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon text-blue"><Edit size={18} /></button>
                      <button className="btn-icon text-red"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCinemas;
