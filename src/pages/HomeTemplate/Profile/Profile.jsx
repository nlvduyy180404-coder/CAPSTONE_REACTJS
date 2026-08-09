import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { layThongTinTaiKhoan, capNhatThongTinCaNhan } from './slice';
import dayjs from 'dayjs';

const Profile = () => {
  const dispatch = useDispatch();
  const { thongTinTaiKhoan, dangTai } = useSelector((state) => state.profileReducer);
  
  const [activeTab, setActiveTab] = useState('THONG_TIN');
  
  const [formData, setFormData] = useState({
    taiKhoan: '',
    matKhau: '',
    email: '',
    soDt: '',
    maNhom: 'GP01',
    maLoaiNguoiDung: 'KhachHang',
    hoTen: '',
  });

  const [loi, setLoi] = useState('');
  const [thongBao, setThongBao] = useState('');

  useEffect(() => {
    dispatch(layThongTinTaiKhoan());
  }, [dispatch]);

  useEffect(() => {
    if (thongTinTaiKhoan) {
      setFormData({
        taiKhoan: thongTinTaiKhoan.taiKhoan || '',
        matKhau: thongTinTaiKhoan.matKhau || '',
        email: thongTinTaiKhoan.email || '',
        soDt: thongTinTaiKhoan.soDT || thongTinTaiKhoan.soDt || '',
        maNhom: thongTinTaiKhoan.maNhom || 'GP01',
        maLoaiNguoiDung: thongTinTaiKhoan.maLoaiNguoiDung || 'KhachHang',
        hoTen: thongTinTaiKhoan.hoTen || '',
      });
    }
  }, [thongTinTaiKhoan]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCapNhat = async (e) => {
    e.preventDefault();
    setLoi('');
    setThongBao('');

    try {
      const result = await dispatch(capNhatThongTinCaNhan(formData)).unwrap();
      if (result) {
        setThongBao('Cập nhật thông tin thành công!');
      }
    } catch (error) {
      setLoi(error || 'Đã xảy ra lỗi khi cập nhật.');
    }
  };

  const renderThongTinCaNhan = () => (
    <form onSubmit={handleCapNhat} className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none"></div>
      
      {loi && <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-medium text-sm">{loi}</div>}
      {thongBao && <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 font-medium text-sm">{thongBao}</div>}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-white/10 bg-[#0b0b1a]/50 px-4 py-3 text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all box-glow"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide">Tài khoản</label>
          <input
            type="text"
            name="taiKhoan"
            value={formData.taiKhoan}
            disabled
            className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-gray-400 cursor-not-allowed"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide">Họ tên</label>
          <input
            type="text"
            name="hoTen"
            value={formData.hoTen}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-white/10 bg-[#0b0b1a]/50 px-4 py-3 text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all box-glow"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide">Mật khẩu</label>
          <input
            type="password"
            name="matKhau"
            value={formData.matKhau}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-white/10 bg-[#0b0b1a]/50 px-4 py-3 text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all box-glow"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide">Số điện thoại</label>
          <input
            type="text"
            name="soDt"
            value={formData.soDt}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-white/10 bg-[#0b0b1a]/50 px-4 py-3 text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all box-glow"
          />
        </div>
      </div>
      
      <div className="mt-10 text-right relative z-10">
        <button
          type="submit"
          disabled={dangTai}
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-3.5 text-[15px] font-bold text-white transition-all hover:from-orange-400 hover:to-amber-400 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
        >
          {dangTai ? 'ĐANG XỬ LÝ...' : 'CẬP NHẬT THÔNG TIN'}
        </button>
      </div>
    </form>
  );

  const renderLichSuDatVe = () => {
    const thongTinDatVe = thongTinTaiKhoan?.thongTinDatVe || [];
    
    if (thongTinDatVe.length === 0) {
      return (
        <div className="glass-panel p-12 text-center rounded-3xl border border-white/10">
          <div className="w-20 h-20 mx-auto rounded-full bg-white/5 flex items-center justify-center text-4xl mb-4">🎫</div>
          <h3 className="text-xl font-bold text-white mb-2">Chưa có vé nào</h3>
          <p className="text-gray-400">Bạn chưa thực hiện giao dịch đặt vé nào trên hệ thống.</p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {thongTinDatVe.map((ve, index) => (
          <div key={index} className="glass-panel rounded-3xl border border-white/10 overflow-hidden group hover:border-orange-500/30 transition-all duration-300">
            <div className="flex flex-col md:flex-row">
              {/* Cột Trái: Ảnh */}
              <div className="md:w-1/4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#09090b] opacity-80 md:hidden"></div>
                <img 
                  src={ve.hinhAnh} 
                  alt={ve.tenPhim} 
                  className="w-full h-full object-cover min-h-[160px] md:min-h-full group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2000&auto=format&fit=crop'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/60 hidden md:block"></div>
              </div>
              
              {/* Cột Phải: Thông tin */}
              <div className="p-6 md:p-8 flex-1 relative bg-[#0b0b1a]/80 backdrop-blur-md">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-[50px] pointer-events-none"></div>
                
                <h3 className="text-2xl font-black text-white mb-2 uppercase text-glow">{ve.tenPhim}</h3>
                <p className="text-orange-400 text-sm font-medium mb-6">
                  Ngày đặt: {dayjs(ve.ngayDat).format('DD-MM-YYYY HH:mm')}
                </p>
                
                {ve.danhSachGhe && ve.danhSachGhe.length > 0 && (
                  <div className="bg-white/5 rounded-2xl p-5 border border-white/5">
                    <p className="font-bold text-white mb-3 text-lg flex items-center gap-2">
                      <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                      {ve.danhSachGhe[0].tenHeThongRap} <span className="text-gray-500 font-normal mx-1">|</span> {ve.danhSachGhe[0].tenCumRap}
                    </p>
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-gray-400 text-sm mr-2">Ghế đã chọn:</span>
                      {ve.danhSachGhe.map(ghe => (
                        <span key={ghe.maGhe} className="px-3 py-1 bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/30 text-orange-400 font-bold text-xs rounded-md shadow-[0_0_10px_rgba(249,115,22,0.1)]">
                          {ghe.tenGhe}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#09090b] pt-28 pb-20 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-96 bg-orange-600/10 blur-[150px] -z-10 rounded-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-wider text-glow mb-4">
            Trang <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Cá Nhân</span>
          </h1>
          <p className="text-gray-400">Quản lý thông tin tài khoản và xem lại các giao dịch đặt vé của bạn.</p>
        </div>

        {/* Cinematic Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex glass-panel p-1.5 rounded-full border border-white/10 bg-black/40 backdrop-blur-md relative">
            <button
              className={`relative z-10 py-3 px-8 font-bold text-sm uppercase tracking-wide rounded-full transition-all duration-300 ${activeTab === 'THONG_TIN' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
              onClick={() => setActiveTab('THONG_TIN')}
            >
              Thông tin tài khoản
            </button>
            <button
              className={`relative z-10 py-3 px-8 font-bold text-sm uppercase tracking-wide rounded-full transition-all duration-300 ${activeTab === 'LICH_SU' ? 'text-white' : 'text-gray-400 hover:text-white'}`}
              onClick={() => setActiveTab('LICH_SU')}
            >
              Lịch sử đặt vé
            </button>
            
            {/* Pill Indicator */}
            <div 
              className={`absolute top-1.5 bottom-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-300 ease-out shadow-[0_0_15px_rgba(249,115,22,0.4)] z-0`}
              style={{
                left: activeTab === 'THONG_TIN' ? '6px' : '50%',
                width: activeTab === 'THONG_TIN' ? 'calc(50% - 6px)' : 'calc(50% - 6px)'
              }}
            ></div>
          </div>
        </div>

        {/* Content Area */}
        <div className="transition-all duration-500 animate-[fadeIn_0.5s_ease-out]">
          {!thongTinTaiKhoan && dangTai ? (
            <div className="text-center py-20">
              <div className="inline-block w-12 h-12 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin box-glow"></div>
              <p className="mt-4 text-orange-400 font-bold tracking-widest uppercase">Đang tải...</p>
            </div>
          ) : (
            activeTab === 'THONG_TIN' ? renderThongTinCaNhan() : renderLichSuDatVe()
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
