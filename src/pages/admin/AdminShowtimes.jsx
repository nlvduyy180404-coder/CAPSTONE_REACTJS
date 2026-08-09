import React, { useState } from 'react';
import { Edit, Trash2, Search, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AdminPages.css';

const INITIAL_MOCK_SHOWTIMES = [
  { id: 'ST01', film: 'Mắt Biếc', cinema: 'CGV Sư Vạn Hạnh', room: 'Rạp 1', date: '25-10-2026', time: '18:00', price: '90,000đ' },
  { id: 'ST02', film: 'Bố Già Rồi', cinema: 'BHD Star Thảo Điền', room: 'Rạp 3', date: '25-10-2026', time: '19:30', price: '85,000đ' },
  { id: 'ST03', film: 'Avenger', cinema: 'Lotte Cinema Gò Vấp', room: 'IMAX', date: '26-10-2026', time: '20:00', price: '150,000đ' },
  { id: 'ST04', film: 'Mắt Biếc', cinema: 'CGV Sư Vạn Hạnh', room: 'Rạp 2', date: '26-10-2026', time: '21:00', price: '90,000đ' },
];

const getInitialShowtimes = () => {
  try {
    const saved = localStorage.getItem('demo_showtimes');
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return INITIAL_MOCK_SHOWTIMES;
};

const AdminShowtimes = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [showtimes, setShowtimes] = useState(getInitialShowtimes);

  React.useEffect(() => {
    localStorage.setItem('demo_showtimes', JSON.stringify(showtimes));
  }, [showtimes]);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentShowtime, setCurrentShowtime] = useState({ id: '', film: '', cinema: '', room: '', date: '', time: '', price: '' });

  const handleSearch = (e) => {
    e.preventDefault();
  };

  const filteredShowtimes = showtimes.filter(st => 
    st.film.toLowerCase().includes(searchTerm.toLowerCase()) || 
    st.cinema.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa lịch chiếu này?')) {
      setShowtimes(showtimes.filter(st => st.id !== id));
    }
  };

  const handleCreateClick = () => {
    alert('Vui lòng chọn một bộ phim cụ thể từ danh sách Phim để tạo lịch chiếu!');
    navigate('/admin/films');
  };

  const openEditModal = (showtime) => {
    setCurrentShowtime(showtime);
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setShowtimes(showtimes.map(st => st.id === currentShowtime.id ? currentShowtime : st));
    setIsModalOpen(false);
  };

  return (
    <div className="admin-page relative">
      <div className="page-header">
        <h1 className="page-title">Quản lý Lịch chiếu</h1>
        <div className="actions-bar">
          <button className="btn-add" onClick={handleCreateClick}>
            <Plus size={18} style={{marginRight: '0.25rem', display: 'inline-block', verticalAlign: 'text-bottom'}} /> 
            Tạo lịch chiếu
          </button>
        </div>
      </div>
      
      <form onSubmit={handleSearch} className="search-bar">
        <input 
          type="text" 
          placeholder="Tìm theo tên phim hoặc cụm rạp..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" className="btn-search">
          <Search size={18} />
        </button>
      </form>

      <div className="table-container mb-4">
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
            {filteredShowtimes.map(st => (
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
                    <button className="btn-icon text-blue" onClick={() => openEditModal(st)} title="Sửa lịch chiếu"><Edit size={18} /></button>
                    <button className="btn-icon text-red" onClick={() => handleDelete(st.id)} title="Xóa lịch chiếu"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredShowtimes.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center p-4">Không tìm thấy lịch chiếu nào.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <form onSubmit={handleSave} className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-8 w-[500px] shadow-2xl relative">
            <h2 className="text-xl font-bold text-white mb-6 uppercase">
              Chỉnh sửa lịch chiếu
            </h2>
            
            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Tên Phim</label>
              <input 
                type="text" 
                disabled
                className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-gray-500 cursor-not-allowed"
                value={currentShowtime.film}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Ngày chiếu</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:border-orange-500 focus:outline-none"
                  value={currentShowtime.date}
                  onChange={e => setCurrentShowtime({...currentShowtime, date: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Giờ chiếu</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:border-orange-500 focus:outline-none"
                  value={currentShowtime.time}
                  onChange={e => setCurrentShowtime({...currentShowtime, time: e.target.value})}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Phòng chiếu</label>
              <input 
                type="text" 
                required
                className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:border-orange-500 focus:outline-none"
                value={currentShowtime.room}
                onChange={e => setCurrentShowtime({...currentShowtime, room: e.target.value})}
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Giá vé</label>
              <input 
                type="text" 
                required
                className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:border-orange-500 focus:outline-none"
                value={currentShowtime.price}
                onChange={e => setCurrentShowtime({...currentShowtime, price: e.target.value})}
              />
            </div>

            <div className="flex justify-end gap-3">
              <button 
                type="button" 
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 rounded-lg font-bold text-gray-400 bg-white/5 hover:bg-white/10 hover:text-white transition-colors"
              >
                Hủy
              </button>
              <button 
                type="submit" 
                className="px-5 py-2 rounded-lg font-bold text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:scale-105 transition-transform"
              >
                Lưu lại
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminShowtimes;
