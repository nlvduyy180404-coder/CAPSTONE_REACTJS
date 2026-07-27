import React, { useState } from 'react';
import { Edit, Trash2, Search, Plus } from 'lucide-react';
import './AdminPages.css';

const MOCK_SHOWTIMES = [
  { id: 'ST01', film: 'Mắt Biếc', cinema: 'CGV Sư Vạn Hạnh', room: 'Rạp 1', date: '25-10-2026', time: '18:00', price: '90,000đ' },
  { id: 'ST02', film: 'Bố Già Rồi', cinema: 'BHD Star Thảo Điền', room: 'Rạp 3', date: '25-10-2026', time: '19:30', price: '85,000đ' },
  { id: 'ST03', film: 'Avenger', cinema: 'Lotte Cinema Gò Vấp', room: 'IMAX', date: '26-10-2026', time: '20:00', price: '150,000đ' },
  { id: 'ST04', film: 'Mắt Biếc', cinema: 'CGV Sư Vạn Hạnh', room: 'Rạp 2', date: '26-10-2026', time: '21:00', price: '90,000đ' },
];

const AdminShowtimes = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="admin-page">
      <h1 className="page-title">Quản lý Lịch chiếu</h1>
      
      <div className="actions-bar">
        <button className="btn-add">
          <Plus size={18} style={{marginRight: '0.25rem', display: 'inline-block', verticalAlign: 'text-bottom'}} /> 
          Tạo lịch chiếu
        </button>
      </div>
      
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Tìm theo tên phim hoặc cụm rạp..." 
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
              <th>Mã lịch chiếu</th>
              <th>Tên phim</th>
              <th>Cụm rạp</th>
              <th>Phòng chiếu</th>
              <th>Ngày chiếu</th>
              <th>Giờ chiếu</th>
              <th>Giá vé</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_SHOWTIMES.map(st => (
              <tr key={st.id}>
                <td>{st.id}</td>
                <td className="font-medium text-blue">{st.film}</td>
                <td>{st.cinema}</td>
                <td>{st.room}</td>
                <td className="font-medium">{st.date}</td>
                <td className="font-medium">{st.time}</td>
                <td style={{color: '#10b981', fontWeight: 600}}>{st.price}</td>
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

export default AdminShowtimes;
