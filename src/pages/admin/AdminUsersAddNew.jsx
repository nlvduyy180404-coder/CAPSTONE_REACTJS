import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { themNguoiDungAdmin, layDanhSachLoaiNguoiDungAdmin } from './AdminUsers/slice';
import { MA_NHOM } from '../../services/constant';
import './AdminPages.css';

const AdminUsersAddNew = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { danhSachLoaiNguoiDung, dangTai } = useSelector((state) => state.adminUsersReducer);

  const [formData, setFormData] = useState({
    taiKhoan: '',
    matKhau: '',
    email: '',
    soDt: '',
    maNhom: MA_NHOM,
    maLoaiNguoiDung: 'KhachHang',
    hoTen: '',
  });

  const [loi, setLoi] = useState('');

  useEffect(() => {
    dispatch(layDanhSachLoaiNguoiDungAdmin());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoi('');

    try {
      const actionResult = await dispatch(themNguoiDungAdmin(formData)).unwrap();
      if (actionResult) {
        alert('Thêm người dùng thành công!');
        navigate('/admin/users');
      }
    } catch (error) {
      setLoi(error || 'Đã xảy ra lỗi khi thêm người dùng.');
    }
  };

  return (
    <div className="admin-page p-6">
      <div className="page-header">
        <h1 className="page-title">Thêm người dùng</h1>
      </div>
      {loi && <div className="text-red-500 mb-4">{loi}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-6">
          <div className="mb-4">
            <label>Tài khoản</label>
            <input
              type="text"
              name="taiKhoan"
              value={formData.taiKhoan}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label>Mật khẩu</label>
            <input
              type="password"
              name="matKhau"
              value={formData.matKhau}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label>Họ tên</label>
            <input
              type="text"
              name="hoTen"
              value={formData.hoTen}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label>Số điện thoại</label>
            <input
              type="text"
              name="soDt"
              value={formData.soDt}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label>Loại người dùng</label>
            <select
              name="maLoaiNguoiDung"
              value={formData.maLoaiNguoiDung}
              onChange={handleChange}
              required
            >
              {danhSachLoaiNguoiDung?.map((loai) => (
                <option key={loai.maLoaiNguoiDung} value={loai.maLoaiNguoiDung}>
                  {loai.tenLoai}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-8">
          <button
            type="button"
            onClick={() => navigate('/admin/users')}
            className="btn-cancel"
          >
            Hủy
          </button>
          <button
            type="submit"
            disabled={dangTai}
            className="btn-add"
          >
            {dangTai ? 'Đang thêm...' : 'Thêm'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminUsersAddNew;
