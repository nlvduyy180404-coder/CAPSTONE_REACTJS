import React, { useState } from 'react';
import { Edit, Trash2, Search } from 'lucide-react';
import './AdminFilms.css';

const MOCK_FILMS = [
  { id: 1314, image: 'https://picsum.photos/id/237/50/50', name: 'Mỹ Toàn', description: 'phim hay quá' },
  { id: 1329, image: 'https://picsum.photos/id/238/50/50', name: 'Bố Già Rồi', description: 'Tui coi rồi nên tui biết' },
  { id: 1344, image: 'https://picsum.photos/id/239/50/50', name: 'Avenger', description: 'Giám Mục Bóng Tối (Woo Do Hwan) - tên quỷ Satan độ...' },
  { id: 1359, image: 'https://picsum.photos/id/240/50/50', name: 'Vợ 3', description: 'hay' },
  { id: 1374, image: 'https://picsum.photos/id/241/50/50', name: 'Natra Two 3', description: 'ababababababab' },
  { id: 1389, image: 'https://picsum.photos/id/242/50/50', name: 'Diệp Vấn', description: 'Diệp Vấn là một bộ phim điện ảnh võ thuật bản tiểu...' },
  { id: 1404, image: 'https://picsum.photos/id/243/50/50', name: 'Mắt Biếc', description: 'Trứng rán cần mỡ, bắp cần bơ, yêu không cần cớ, cầ...' },
];

const AdminFilms = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="admin-films">
      <h1 className="page-title">Quản lý Phim</h1>
      
      <div className="actions-bar">
        <button className="btn-add">Thêm phim</button>
      </div>
      
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="input search text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn-search">
          <Search size={18} />
        </button>
      </div>

      <div className="table-container">
        <table className="films-table">
          <thead>
            <tr>
              <th>Mã phim <span className="sort-icon">↕</span></th>
              <th>Hình ảnh</th>
              <th>Tên phim <span className="sort-icon">↕</span></th>
              <th>Mô tả</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_FILMS.map(film => (
              <tr key={film.id}>
                <td>{film.id}</td>
                <td>
                  <img src={film.image} alt={film.name} className="film-thumbnail" />
                </td>
                <td className="font-medium">{film.name}</td>
                <td className="text-muted">{film.description}</td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-icon text-blue">
                      <Edit size={18} />
                    </button>
                    <button className="btn-icon text-red">
                      <Trash2 size={18} />
                    </button>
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

export default AdminFilms;
