// src/pages/HomeTemplate/_components/Footer/index.jsx
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-transparent border-t border-white/10 relative overflow-hidden mt-20">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] h-48 bg-orange-600/10 blur-[120px] -z-10 rounded-full pointer-events-none"></div>

      <div className="mx-auto w-full max-w-screen-xl p-4 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          {/* Logo + mô tả (Chiếm 4 cột trên Desktop) */}
          <div className="md:col-span-5 lg:col-span-4">
            <NavLink
              to="/"
              className="flex items-center space-x-3 rtl:space-x-reverse group mb-6"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center box-glow transition-transform duration-500 group-hover:rotate-[360deg]">
                <svg
                  className="w-6 h-6 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
                </svg>
              </div>
              <span className="self-center text-3xl font-black tracking-wider whitespace-nowrap bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent group-hover:text-glow">
                CYBER<span className="text-white">MOVIE</span>
              </span>
            </NavLink>
            <p className="text-[15px] text-gray-400 leading-relaxed font-medium mb-6">
              Hệ thống đặt vé xem phim trực tuyến hàng đầu. Khám phá các siêu phẩm điện ảnh, chọn chỗ ngồi ưng ý và thanh toán siêu tốc chỉ trong nháy mắt.
            </p>
          </div>

          {/* Các cột thông tin (Chiếm 7 cột còn lại) */}
          <div className="md:col-span-7 lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6">
            {/* Cột 1: Khám phá */}
            <div>
              <h2 className="mb-6 text-sm font-black text-white uppercase tracking-widest relative inline-block">
                Khám phá
                <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-orange-500 rounded-full"></span>
              </h2>
              <ul className="text-gray-400 font-medium space-y-4 text-[15px]">
                <li>
                  <NavLink to="/" className="hover:text-orange-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    Trang chủ
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/list-movie" className="hover:text-orange-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    Danh sách phim
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/cinema-system" className="hover:text-orange-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    Cụm rạp
                  </NavLink>
                </li>
              </ul>
            </div>

            {/* Cột 2: Tài khoản */}
            <div>
              <h2 className="mb-6 text-sm font-black text-white uppercase tracking-widest relative inline-block">
                Tài khoản
                <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-orange-500 rounded-full"></span>
              </h2>
              <ul className="text-gray-400 font-medium space-y-4 text-[15px]">
                <li>
                  <NavLink to="/dang-nhap" className="hover:text-orange-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    Đăng nhập (Khách hàng)
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/dang-ky" className="hover:text-orange-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    Đăng ký mới
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/login" className="hover:text-orange-400 transition-colors flex items-center gap-2 group text-orange-500/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    Đăng nhập Admin
                  </NavLink>
                </li>
              </ul>
            </div>

            {/* Cột 3: Liên hệ & Phát triển */}
            <div>
              <h2 className="mb-6 text-sm font-black text-orange-400 uppercase tracking-widest relative inline-block text-glow">
                Phát triển bởi
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-amber-300 rounded-full"></span>
              </h2>
              <div className="text-gray-400 font-medium space-y-4 text-[15px]">
                <div className="flex flex-col gap-1">
                  <span className="text-white font-bold text-lg">Nguyễn Lê Văn Duy</span>
                  <span className="text-sm text-orange-400">Lead Fullstack Developer</span>
                </div>
                
                <div className="flex flex-col gap-0.5 mt-3 pl-3 border-l-2 border-white/10">
                  <span className="text-gray-300 font-medium text-[15px]">Nghĩa Trương</span>
                  <span className="text-[13px] text-gray-500">Frontend Supporter</span>
                </div>
                
                <a href="mailto:nlvduyy180404@gmail.com" className="flex items-center gap-3 mt-4 hover:text-orange-400 transition-colors group glass-panel p-3 rounded-xl border border-white/5 hover:border-orange-500/30 w-max">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-sm">nlvduyy180404@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr className="my-10 border-white/5" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <span className="text-[15px] font-medium text-gray-500">
            © {new Date().getFullYear()} CyberMovie. Đồ án thiết kế bởi <span className="text-orange-400 font-bold">Nguyễn Lê Văn Duy</span>.
          </span>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full glass-panel border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(249,115,22,0.3)]">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass-panel border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(249,115,22,0.3)]">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass-panel border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(249,115,22,0.3)]">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
