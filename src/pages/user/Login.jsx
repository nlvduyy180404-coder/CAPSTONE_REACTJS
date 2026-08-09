import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { luuNguoiDungVaoLocal } from '../../services/constant';

const Login = () => {
  const navigate = useNavigate();
  const [taiKhoan, setTaiKhoan] = useState('');
  const [matKhau, setMatKhau] = useState('');
  const [loi, setLoi] = useState('');
  const [dangXuLy, setDangXuLy] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoi('');
    setDangXuLy(true);

    // Simulate API request delay
    setTimeout(() => {
      setDangXuLy(false);
      
      // Verify hardcoded admin account
      if (taiKhoan === 'duy' && matKhau === 'duy123') {
        const fakeAdminUser = {
          taiKhoan: 'duy',
          hoTen: 'Nguyễn Lê Văn Duy',
          maLoaiNguoiDung: 'QuanTri',
          accessToken: 'fake_admin_token_for_demo',
          email: 'duy@cybermovie.com'
        };
        luuNguoiDungVaoLocal(fakeAdminUser);
        navigate('/admin/dashboard');
      } else {
        setLoi('Tài khoản hoặc mật khẩu quản trị không chính xác.');
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#09090b] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-96 bg-orange-600/10 blur-[150px] -z-10 rounded-full pointer-events-none"></div>

      <div className="w-full max-w-md glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-xl relative">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center box-glow mb-6">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-white uppercase tracking-widest text-glow mb-2">Hệ Thống</h2>
          <p className="text-orange-400 font-bold tracking-widest text-sm uppercase">Quản Trị Viên</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6" autoComplete="off">
          {loi && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-medium text-sm text-center animate-[fadeIn_0.3s_ease-out]">
              {loi}
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide">Tài khoản Admin</label>
            <input 
              type="text" 
              value={taiKhoan}
              onChange={(e) => setTaiKhoan(e.target.value)}
              placeholder="Nhập tài khoản" 
              required 
              autoComplete="off"
              className="w-full rounded-xl border border-white/10 bg-[#0b0b1a]/50 px-4 py-3.5 text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all box-glow"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2 uppercase tracking-wide">Mật khẩu</label>
            <input 
              type="password" 
              value={matKhau}
              onChange={(e) => setMatKhau(e.target.value)}
              placeholder="Nhập mật khẩu" 
              required 
              autoComplete="new-password"
              className="w-full rounded-xl border border-white/10 bg-[#0b0b1a]/50 px-4 py-3.5 text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all box-glow"
            />
          </div>

          <button 
            type="submit" 
            disabled={dangXuLy}
            className="w-full mt-8 flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-[15px] font-bold text-white transition-all hover:from-orange-400 hover:to-amber-400 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
          >
            {dangXuLy ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                ĐANG XÁC THỰC...
              </>
            ) : "ĐĂNG NHẬP HỆ THỐNG"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
