import React, { useState } from 'react';
import { Edit, Trash2, Search, Plus } from 'lucide-react';
import './AdminPages.css';

const INITIAL_MOCK_CINEMAS = [
  { id: 'CN01', logo: 'CGV', name: 'CGV Sư Vạn Hạnh', address: 'Tầng 6 Vạn Hạnh Mall, Q.10', rooms: 7 },
  { id: 'CN02', logo: 'CGV', name: 'CGV Pearl Plaza', address: 'Tầng 5 Pearl Plaza, Q.Bình Thạnh', rooms: 5 },
  { id: 'CN03', logo: 'BHD', name: 'BHD Star Thảo Điền', address: 'Tầng 5 Vincom Mega Mall Thảo Điền', rooms: 6 },
  { id: 'CN04', logo: 'Lotte', name: 'Lotte Cinema Gò Vấp', address: 'Tầng 3 Lotte Mart Gò Vấp', rooms: 4 },
  { id: 'CN05', logo: 'Galaxy', name: 'Galaxy Nguyễn Du', address: '116 Nguyễn Du, Q.1', rooms: 5 },
];

const getInitialCinemas = () => {
  try {
    const saved = localStorage.getItem('demo_cinemas');
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return INITIAL_MOCK_CINEMAS;
};

const AdminCinemas = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cinemas, setCinemas] = useState(getInitialCinemas);

  React.useEffect(() => {
    localStorage.setItem('demo_cinemas', JSON.stringify(cinemas));
  }, [cinemas]);
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [currentCinema, setCurrentCinema] = useState({ id: '', logo: 'CGV', name: '', address: '', rooms: 1 });

  const getLogoColor = (logo) => {
    switch(logo) {
      case 'CGV': return { bg: '#fee2e2', color: '#ef4444' };
      case 'BHD': return { bg: '#dcfce7', color: '#22c55e' };
      case 'Lotte': return { bg: '#fef9c3', color: '#eab308' };
      case 'Galaxy': return { bg: '#e0e7ff', color: '#6366f1' };
      default: return { bg: '#f1f5f9', color: '#64748b' };
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
  };

  const filteredCinemas = cinemas.filter(cinema => 
    cinema.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    cinema.logo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa cụm rạp này khỏi hệ thống?')) {
      setCinemas(cinemas.filter(c => c.id !== id));
    }
  };

  const openModal = (mode, cinema = null) => {
    setModalMode(mode);
    setCurrentCinema(cinema || { id: '', logo: 'CGV', name: '', address: '', rooms: 1 });
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (modalMode === 'add') {
      const newId = 'CN' + Math.floor(Math.random() * 1000);
      setCinemas([{ ...currentCinema, id: newId }, ...cinemas]);
    } else {
      setCinemas(cinemas.map(c => c.id === currentCinema.id ? currentCinema : c));
    }
    setIsModalOpen(false);
  };

  return (
    <div className="admin-page relative">
      <div className="page-header">
        <h1 className="page-title">Quản lý Cụm Rạp</h1>
        <div className="actions-bar">
          <button className="btn-add" onClick={() => openModal('add')}>
            <Plus size={18} style={{marginRight: '0.25rem', display: 'inline-block', verticalAlign: 'text-bottom'}} /> 
            Thêm cụm rạp
          </button>
        </div>
      </div>
      
      <form onSubmit={handleSearch} className="search-bar">
        <input 
          type="text" 
          placeholder="Nhập tên rạp cần tìm..." 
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
              <th>Hệ thống</th>
              <th>Tên cụm rạp</th>
              <th>Địa chỉ</th>
              <th>Số phòng chiếu</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filteredCinemas.map(cinema => {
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
                      <button className="btn-icon text-blue" onClick={() => openModal('edit', cinema)} title="Sửa rạp"><Edit size={18} /></button>
                      <button className="btn-icon text-red" onClick={() => handleDelete(cinema.id)} title="Xóa rạp"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              )
            })}
            {filteredCinemas.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-4">Không tìm thấy cụm rạp nào.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <form onSubmit={handleSave} className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-8 w-[500px] shadow-2xl relative">
            <h2 className="text-xl font-bold text-white mb-6 uppercase">
              {modalMode === 'add' ? 'Thêm cụm rạp mới' : 'Chỉnh sửa cụm rạp'}
            </h2>
            
            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Hệ thống rạp</label>
              <select 
                className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:border-orange-500 focus:outline-none"
                value={currentCinema.logo}
                onChange={e => setCurrentCinema({...currentCinema, logo: e.target.value})}
              >
                <option value="CGV">CGV</option>
                <option value="BHD">BHD Star</option>
                <option value="Lotte">Lotte Cinema</option>
                <option value="Galaxy">Galaxy Cinema</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Tên cụm rạp</label>
              <input 
                type="text" 
                required
                className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:border-orange-500 focus:outline-none"
                value={currentCinema.name}
                onChange={e => setCurrentCinema({...currentCinema, name: e.target.value})}
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Địa chỉ</label>
              <input 
                type="text" 
                required
                className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:border-orange-500 focus:outline-none"
                value={currentCinema.address}
                onChange={e => setCurrentCinema({...currentCinema, address: e.target.value})}
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-400 uppercase mb-2">Số phòng chiếu</label>
              <input 
                type="number" 
                required
                min="1"
                className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-white focus:border-orange-500 focus:outline-none"
                value={currentCinema.rooms}
                onChange={e => setCurrentCinema({...currentCinema, rooms: e.target.value})}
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

export default AdminCinemas;
