import React, { useState, useEffect } from 'react';
import { Edit, Trash2, Search, Plus } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  layDanhSachNguoiDungAdmin, 
  xoaNguoiDungAdmin, 
  luuThongTinNguoiDungEdit 
} from './AdminUsers/slice';
import PhanTrang from '../../components/Pagination/PhanTrang';
import './AdminPages.css';

const SO_NGUOI_DUNG_MOI_TRANG = 10;

const AdminUsers = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { danhSachNguoiDung, dangTai } = useSelector((state) => state.adminUsersReducer);

  const [searchTerm, setSearchTerm] = useState('');
  const [trangHienTai, setTrangHienTai] = useState(1);

  useEffect(() => {
    if (!danhSachNguoiDung || danhSachNguoiDung.length === 0) {
      dispatch(layDanhSachNguoiDungAdmin());
    }
  }, [dispatch, danhSachNguoiDung?.length]);

  const handleSearch = (e) => {
    e.preventDefault();
    setTrangHienTai(1);
    dispatch(layDanhSachNguoiDungAdmin(searchTerm));
  };

  const handleDelete = (taiKhoan) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa người dùng này?')) {
      dispatch(xoaNguoiDungAdmin(taiKhoan));
    }
  };

  const handleEdit = (user) => {
    dispatch(luuThongTinNguoiDungEdit(user));
    navigate(`/admin/users/edit/${user.taiKhoan}`);
  };

  // Pagination logic (Client-side slicing since API might return all)
  const tongSoTrang = Math.ceil((danhSachNguoiDung?.length || 0) / SO_NGUOI_DUNG_MOI_TRANG);
  const indexOfLastItem = trangHienTai * SO_NGUOI_DUNG_MOI_TRANG;
  const indexOfFirstItem = indexOfLastItem - SO_NGUOI_DUNG_MOI_TRANG;
  const currentUsers = danhSachNguoiDung?.slice(indexOfFirstItem, indexOfLastItem) || [];

  const xuLyDoiTrang = (pageNumber) => {
    setTrangHienTai(pageNumber);
  };

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1 className="page-title">Quản lý Người dùng</h1>
        <div className="actions-bar">
          <button className="btn-add" onClick={() => navigate('/admin/users/addnew')}>
            <Plus size={18} style={{marginRight: '0.25rem', display: 'inline-block', verticalAlign: 'text-bottom'}} /> 
            Thêm người dùng
          </button>
        </div>
      </div>
      
      <form onSubmit={handleSearch} className="search-bar">
        <input 
          type="text" 
          placeholder="Nhập tài khoản hoặc họ tên..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" className="btn-search">
          <Search size={18} />
        </button>
      </form>

      <div className="table-container mb-4">
        {dangTai && <div className="text-center p-4">Đang tải dữ liệu...</div>}
        {!dangTai && (
          <table className="data-table">
            <thead>
              <tr>
                <th>Tài khoản</th>
                <th>Họ tên</th>
                <th>Email</th>
                <th>Số điện thoại</th>
                <th>Loại người dùng</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map(user => (
                <tr key={user.taiKhoan}>
                  <td>{user.taiKhoan}</td>
                  <td className="font-medium">{user.hoTen}</td>
                  <td>{user.email}</td>
                  <td>{user.soDT || user.soDt}</td>
                  <td>
                    <span className={`badge ${user.maLoaiNguoiDung === 'QuanTri' ? 'admin' : 'user'}`}>
                      {user.maLoaiNguoiDung === 'QuanTri' ? 'Quản trị' : 'Khách hàng'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-icon text-blue"
                        onClick={() => handleEdit(user)}
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        className="btn-icon text-red"
                        onClick={() => handleDelete(user.taiKhoan)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {currentUsers.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center p-4">Không tìm thấy người dùng.</td>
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
          SO_PHIM_MOI_TRANG={SO_NGUOI_DUNG_MOI_TRANG}
        />
      )}
    </div>
  );
};

export default AdminUsers;
