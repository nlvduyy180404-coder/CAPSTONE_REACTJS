import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { layThongTinPhimAdmin, clearThongTinPhim } from './AdminFilms/slice';
import { 
  layThongTinHeThongRap, 
  layThongTinCumRapTheoHeThong, 
  taoLichChieuAdmin, 
  xoaDanhSachCumRap 
} from './AdminFilmsShowtime/slice';
import dayjs from 'dayjs';

const AdminFilmsShowtime = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  // Lấy state từ 2 slices: adminFilmsReducer (để lấy thông tin phim) và adminShowtimeReducer (rạp)
  const { thongTinPhim } = useSelector((state) => state.adminFilmsReducer);
  const { danhSachHeThongRap, danhSachCumRap, dangTai } = useSelector((state) => state.adminShowtimeReducer);

  const [formData, setFormData] = useState({
    maHeThongRap: '',
    maRap: '',
    ngayChieuGioChieu: '',
    giaVe: '',
  });

  const [loi, setLoi] = useState('');

  useEffect(() => {
    // Tải thông tin phim và danh sách hệ thống rạp
    dispatch(layThongTinPhimAdmin(id));
    dispatch(layThongTinHeThongRap());
    
    return () => {
      dispatch(clearThongTinPhim());
      dispatch(xoaDanhSachCumRap());
    };
  }, [dispatch, id]);

  const handleChangeHeThongRap = (e) => {
    const maHeThongRap = e.target.value;
    setFormData((prev) => ({ ...prev, maHeThongRap, maRap: '' })); // Reset cụm rạp khi đổi hệ thống rạp
    if (maHeThongRap) {
      dispatch(layThongTinCumRapTheoHeThong(maHeThongRap));
    } else {
      dispatch(xoaDanhSachCumRap());
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoi('');

    // Định dạng ngày giờ chiếu theo chuẩn BE yêu cầu (VD: dd/MM/yyyy hh:mm:ss)
    let ngayChieuGioChieuFormat = '';
    if (formData.ngayChieuGioChieu) {
      // Input type="datetime-local" trả về "YYYY-MM-DDThh:mm"
      ngayChieuGioChieuFormat = dayjs(formData.ngayChieuGioChieu).format('DD/MM/YYYY hh:mm:ss');
    }

    const payload = {
      maPhim: parseInt(id),
      ngayChieuGioChieu: ngayChieuGioChieuFormat,
      maRap: formData.maRap,
      giaVe: parseInt(formData.giaVe),
    };

    try {
      const actionResult = await dispatch(taoLichChieuAdmin(payload)).unwrap();
      if (actionResult) {
        alert('Tạo lịch chiếu thành công!');
        navigate('/admin/films');
      }
    } catch (error) {
      setLoi(error || 'Đã xảy ra lỗi khi tạo lịch chiếu.');
    }
  };

  if (!thongTinPhim) {
    return <div className="p-6">Đang tải thông tin...</div>;
  }

  return (
    <div className="admin-page p-6">
      <div className="page-header">
        <h1 className="page-title">Tạo lịch chiếu - {thongTinPhim.tenPhim}</h1>
      </div>
      {loi && <div className="text-red-500 mb-4">{loi}</div>}
      
      <div className="flex gap-8">
        {/* Cột trái: Hình ảnh phim */}
        <div className="w-1/4">
          <img 
            src={thongTinPhim.hinhAnh} 
            alt={thongTinPhim.tenPhim} 
            className="w-full rounded shadow object-cover" 
            onError={(e) => { e.target.src = 'https://picsum.photos/300/400'; }}
          />
        </div>

        {/* Cột phải: Form tạo lịch chiếu */}
        <div className="w-3/4">
          <form onSubmit={handleSubmit}>
            
            <div className="mb-4">
              <label>Hệ thống rạp</label>
              <select
                name="maHeThongRap"
                value={formData.maHeThongRap}
                onChange={handleChangeHeThongRap}
                required
              >
                <option value="">Chọn hệ thống rạp</option>
                {danhSachHeThongRap?.map((ht) => (
                  <option key={ht.maHeThongRap} value={ht.maHeThongRap}>
                    {ht.tenHeThongRap}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label>Cụm rạp</label>
              <select
                name="maRap"
                value={formData.maRap}
                onChange={handleChange}
                required
                disabled={!formData.maHeThongRap}
              >
                <option value="">Chọn cụm rạp</option>
                {danhSachCumRap?.map((cumRap) => (
                  <option key={cumRap.maCumRap} value={cumRap.maCumRap}>
                    {cumRap.tenCumRap}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label>Ngày chiếu giờ chiếu</label>
              <input
                type="datetime-local"
                name="ngayChieuGioChieu"
                value={formData.ngayChieuGioChieu}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-6">
              <label>Giá vé</label>
              <input
                type="number"
                name="giaVe"
                value={formData.giaVe}
                onChange={handleChange}
                required
                min="75000"
                max="200000"
                placeholder="Giá vé từ 75,000 đến 200,000"
              />
            </div>

            <div className="flex gap-4 mt-8">
              <button
                type="button"
                onClick={() => navigate('/admin/films')}
                className="btn-cancel"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={dangTai}
                className="btn-add"
              >
                {dangTai ? 'Đang xử lý...' : 'Tạo lịch chiếu'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminFilmsShowtime;
