import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { capNhatNguoiDungAdmin, layDanhSachLoaiNguoiDungAdmin, xoaThongTinNguoiDungEdit } from './AdminUsers/slice';
import { MA_NHOM } from '../../services/constant';
import './AdminPages.css';

const AdminUsersEdit = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams(); // taiKhoan
  const { thongTinNguoiDung, danhSachLoaiNguoiDung, dangTai } = useSelector((state) => state.adminUsersReducer);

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
    
    // Nếu có thông tin người dùng truyền qua Redux thì set vào form
    if (thongTinNguoiDung && thongTinNguoiDung.taiKhoan === id) {
      setFormData({
        taiKhoan: thongTinNguoiDung.taiKhoan,
        matKhau: thongTinNguoiDung.matKhau || '',
        email: thongTinNguoiDung.email,
        soDt: thongTinNguoiDung.soDT || thongTinNguoiDung.soDt || '',
        maNhom: MA_NHOM,
        maLoaiNguoiDung: thongTinNguoiDung.maLoaiNguoiDung,
        hoTen: thongTinNguoiDung.hoTen,
      });
    } else {
      // Trong ứng dụng thực tế, nếu không có thongTinNguoiDung trong Redux (vd F5), 
      // ta cần gọi API lấy chi tiết người dùng. Tuy nhiên API Cybersoft thường dùng danh sách 
      // hoặc lấy qua router state. Tạm thời nếu không có thì báo lỗi.
      setLoi('Không tìm thấy thông tin người dùng. Vui lòng quay lại danh sách.');
    }
    
    return () => {
      dispatch(xoaThongTinNguoiDungEdit());
    };
  }, [dispatch, id, thongTinNguoiDung]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoi('');

    try {
      const actionResult = await dispatch(capNhatNguoiDungAdmin(formData)).unwrap();
      if (actionResult) {
        alert('Cập nhật người dùng thành công!');
        navigate('/admin/users');
      }
    } catch (error) {
      setLoi(error || 'Đã xảy ra lỗi khi cập nhật người dùng.');
    }
  };

  return (
    <div className="admin-page p-6">
      <div className="page-header">
        <h1 className="page-title">Chỉnh sửa người dùng</h1>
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
              disabled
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
            {dangTai ? 'Đang cập nhật...' : 'Cập nhật'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminUsersEdit;
