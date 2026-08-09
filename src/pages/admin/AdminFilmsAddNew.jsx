import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { themPhimUploadHinhAdmin } from './AdminFilms/slice';
import { MA_NHOM } from '../../services/constant';
import dayjs from 'dayjs';
import './AdminPages.css';

const AdminFilmsAddNew = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    tenPhim: '',
    trailer: '',
    moTa: '',
    ngayKhoiChieu: '',
    dangChieu: false,
    sapChieu: false,
    hot: false,
    danhGia: 0,
  });

  const [hinhAnh, setHinhAnh] = useState(null);
  const [hinhAnhPreview, setHinhAnhPreview] = useState('');
  const [loi, setLoi] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setHinhAnh(file);
      // Tạo preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setHinhAnhPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoi('');

    // Xử lý ngày tháng thành định dạng dd/MM/yyyy
    let ngayKhoiChieuFormat = '';
    if (formData.ngayKhoiChieu) {
      ngayKhoiChieuFormat = dayjs(formData.ngayKhoiChieu).format('DD/MM/YYYY');
    }

    const form = new FormData();
    form.append('tenPhim', formData.tenPhim);
    form.append('trailer', formData.trailer);
    form.append('moTa', formData.moTa);
    form.append('maNhom', MA_NHOM);
    form.append('ngayKhoiChieu', ngayKhoiChieuFormat);
    form.append('dangChieu', formData.dangChieu);
    form.append('sapChieu', formData.sapChieu);
    form.append('hot', formData.hot);
    form.append('danhGia', formData.danhGia);
    
    if (hinhAnh) {
      form.append('File', hinhAnh, hinhAnh.name);
    } else {
      setLoi('Vui lòng chọn hình ảnh!');
      return;
    }

    try {
      const actionResult = await dispatch(themPhimUploadHinhAdmin(form)).unwrap();
      if (actionResult) {
        alert('Thêm phim thành công!');
        navigate('/admin/films');
      }
    } catch (error) {
      setLoi(error || 'Đã xảy ra lỗi khi thêm phim.');
    }
  };

  return (
    <div className="admin-page p-6">
      <div className="page-header">
        <h1 className="page-title">Thêm Phim Mới</h1>
      </div>
      
      {loi && <div className="text-red-500 mb-4">{loi}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label>Tên phim</label>
          <input
            type="text"
            name="tenPhim"
            value={formData.tenPhim}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-4">
          <label>Trailer</label>
          <input
            type="text"
            name="trailer"
            value={formData.trailer}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-4">
          <label>Mô tả</label>
          <textarea
            name="moTa"
            value={formData.moTa}
            onChange={handleChange}
            required
            rows="3"
          ></textarea>
        </div>

        <div className="mb-4">
          <label>Ngày khởi chiếu</label>
          <input
            type="date"
            name="ngayKhoiChieu"
            value={formData.ngayKhoiChieu}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="dangChieu"
              checked={formData.dangChieu}
              onChange={handleChange}
              id="dangChieu"
            />
            <label htmlFor="dangChieu" style={{marginBottom: 0}}>Đang chiếu</label>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="sapChieu"
              checked={formData.sapChieu}
              onChange={handleChange}
              id="sapChieu"
            />
            <label htmlFor="sapChieu" style={{marginBottom: 0}}>Sắp chiếu</label>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="hot"
              checked={formData.hot}
              onChange={handleChange}
              id="hot"
            />
            <label htmlFor="hot" style={{marginBottom: 0}}>Hot</label>
          </div>
        </div>

        <div className="mb-4">
          <label>Số sao (Đánh giá)</label>
          <input
            type="number"
            name="danhGia"
            value={formData.danhGia}
            onChange={handleChange}
            min="0"
            max="10"
            required
          />
        </div>

        <div className="mb-6">
          <label>Hình ảnh</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full mb-2"
          />
          {hinhAnhPreview && (
            <img src={hinhAnhPreview} alt="Preview" className="w-32 h-32 object-cover rounded" />
          )}
        </div>

        <div className="flex justify-end gap-4 mt-8">
          <button
            type="button"
            onClick={() => navigate('/admin/films')}
            className="btn-cancel"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="btn-add"
          >
            Thêm phim
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminFilmsAddNew;
