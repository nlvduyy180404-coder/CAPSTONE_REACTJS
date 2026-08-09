import React, { useState, useEffect } from 'react';
import { Edit, Trash2, Search, CalendarDays } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { layDanhSachPhimAdmin, xoaPhimAdmin } from './AdminFilms/slice';
import PhanTrang from '../../components/Pagination/PhanTrang';
import './AdminPages.css';

const SO_PHIM_MOI_TRANG = 10;

const AdminFilms = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { danhSachPhim, dangTai } = useSelector((state) => state.adminFilmsReducer);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [trangHienTai, setTrangHienTai] = useState(1);

  useEffect(() => {
    if (!danhSachPhim || danhSachPhim.length === 0) {
      dispatch(layDanhSachPhimAdmin());
    }
  }, [dispatch, danhSachPhim?.length]);

  // Handle Search
  const filteredFilms = danhSachPhim?.filter((film) =>
    film.tenPhim.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  // Handle Pagination
  const tongSoTrang = Math.ceil(filteredFilms.length / SO_PHIM_MOI_TRANG);
  const indexOfLastFilm = trangHienTai * SO_PHIM_MOI_TRANG;
  const indexOfFirstFilm = indexOfLastFilm - SO_PHIM_MOI_TRANG;
  const currentFilms = filteredFilms.slice(indexOfFirstFilm, indexOfLastFilm);

  const xuLyDoiTrang = (pageNumber) => {
    setTrangHienTai(pageNumber);
  };

  // Handle Search change (reset page to 1)
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setTrangHienTai(1);
  };

  // Handle Delete
  const handleDelete = (maPhim) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa phim này không?')) {
      dispatch(xoaPhimAdmin(maPhim));
    }
  };

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1 className="page-title">Quản lý Phim</h1>
        <div className="actions-bar">
          <button 
            className="btn-add" 
            onClick={() => navigate('/admin/films/addnew')}
          >
            Thêm phim
          </button>
        </div>
      </div>
      
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Nhập tên phim cần tìm..." 
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <button className="btn-search">
          <Search size={18} />
        </button>
      </div>

      <div className="table-container mb-4">
        {dangTai && <div className="text-center p-4">Đang tải dữ liệu...</div>}
        {!dangTai && (
          <table className="data-table">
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
              {currentFilms.map((film) => (
                <tr key={film.maPhim}>
                  <td>{film.maPhim}</td>
                  <td>
                    <img 
                      src={film.hinhAnh} 
                      alt={film.tenPhim} 
                      className="film-thumbnail" 
                      onError={(e) => { e.target.src = 'https://picsum.photos/50/50'; }}
                    />
                  </td>
                  <td className="font-medium">{film.tenPhim}</td>
                  <td className="text-muted">
                    {film.moTa?.length > 50 ? film.moTa.substring(0, 50) + '...' : film.moTa}
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-icon text-blue" 
                        title="Sửa phim"
                        onClick={() => navigate(`/admin/films/edit/${film.maPhim}`)}
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        className="btn-icon text-red" 
                        title="Xóa phim"
                        onClick={() => handleDelete(film.maPhim)}
                      >
                        <Trash2 size={18} />
                      </button>
                      <button 
                        className="btn-icon text-green" 
                        title="Tạo lịch chiếu"
                        onClick={() => navigate(`/admin/films/showtime/${film.maPhim}`)}
                      >
                        <CalendarDays size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {currentFilms.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-4">Không tìm thấy dữ liệu.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {!dangTai && tongSoTrang > 1 && (
        <PhanTrang
          tongSoTrang={tongSoTrang}
          trangHienTai={trangHienTai}
          xuLyDoiTrang={xuLyDoiTrang}
          SO_PHIM_MOI_TRANG={SO_PHIM_MOI_TRANG}
        />
      )}
    </div>
  );
};

export default AdminFilms;
