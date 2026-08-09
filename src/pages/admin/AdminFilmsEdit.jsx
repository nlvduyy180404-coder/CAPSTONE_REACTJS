import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { capNhatPhimUploadAdmin, layThongTinPhimAdmin, clearThongTinPhim } from './AdminFilms/slice';
import { MA_NHOM } from '../../services/constant';
import dayjs from 'dayjs';
import './AdminPages.css';

const AdminFilmsEdit = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { thongTinPhim, dangTai } = useSelector((state) => state.adminFilmsReducer);

  const [formData, setFormData] = useState({
    maPhim: '',
    tenPhim: '',
    trailer: '',
    moTa: '',
    ngayKhoiChieu: '',
    dangChieu: false,
    sapChieu: false,
    hot: false,
    danhGia: 0,
  });

  const [hinhAnh, setHinhAnh] = useState(null); // File object
  const [hinhAnhPreview, setHinhAnhPreview] = useState('');
  const [loi, setLoi] = useState('');

  useEffect(() => {
    dispatch(layThongTinPhimAdmin(id));
    return () => {
      dispatch(clearThongTinPhim());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (thongTinPhim) {
      setFormData({
        maPhim: thongTinPhim.maPhim,
        tenPhim: thongTinPhim.tenPhim,
        trailer: thongTinPhim.trailer,
        moTa: thongTinPhim.moTa,
        ngayKhoiChieu: dayjs(thongTinPhim.ngayKhoiChieu).format('YYYY-MM-DD'), // Input date type requires YYYY-MM-DD
        dangChieu: thongTinPhim.dangChieu,
        sapChieu: thongTinPhim.sapChieu,
        hot: thongTinPhim.hot,
        danhGia: thongTinPhim.danhGia,
      });
      setHinhAnhPreview(thongTinPhim.hinhAnh);
    }
  }, [thongTinPhim]);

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

    let ngayKhoiChieuFormat = '';
    if (formData.ngayKhoiChieu) {
      ngayKhoiChieuFormat = dayjs(formData.ngayKhoiChieu).format('DD/MM/YYYY');
    }

    const form = new FormData();
    form.append('maPhim', formData.maPhim);
    form.append('tenPhim', formData.tenPhim);
    form.append('trailer', formData.trailer);
    form.append('moTa', formData.moTa);
    form.append('maNhom', MA_NHOM);
    form.append('ngayKhoiChieu', ngayKhoiChieuFormat);
    form.append('dangChieu', formData.dangChieu);
    form.append('sapChieu', formData.sapChieu);
    form.append('hot', formData.hot);
    form.append('danhGia', formData.danhGia);
    
    // Chỉ append File nếu người dùng chọn hình ảnh mới
    if (hinhAnh) {
      form.append('File', hinhAnh, hinhAnh.name);
    }

    try {
      const actionResult = await dispatch(capNhatPhimUploadAdmin(form)).unwrap();
      if (actionResult) {
        alert('Cập nhật phim thành công!');
        navigate('/admin/films');
      }
    } catch (error) {
      setLoi(error || 'Đã xảy ra lỗi khi cập nhật phim.');
    }
  };

  if (dangTai && !thongTinPhim) {
    return <div className="p-6">Đang tải thông tin phim...</div>;
  }

  return (
    <div className="admin-page p-6">
      <div className="page-header">
        <h1 className="page-title">Chỉnh sửa phim</h1>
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
              id="dangChieuEdit"
            />
            <label htmlFor="dangChieuEdit" style={{marginBottom: 0}}>Đang chiếu</label>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="sapChieu"
              checked={formData.sapChieu}
              onChange={handleChange}
              id="sapChieuEdit"
            />
            <label htmlFor="sapChieuEdit" style={{marginBottom: 0}}>Sắp chiếu</label>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="hot"
              checked={formData.hot}
              onChange={handleChange}
              id="hotEdit"
            />
            <label htmlFor="hotEdit" style={{marginBottom: 0}}>Hot</label>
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
            className="w-full mb-2 text-gray-300"
          />
          {hinhAnhPreview && (
            <img 
              src={hinhAnhPreview} 
              alt="Preview" 
              className="w-32 h-32 object-cover rounded shadow-lg" 
              onError={(e) => { e.target.src = 'https://picsum.photos/200/200'; }}
            />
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
            Cập nhật
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminFilmsEdit;
