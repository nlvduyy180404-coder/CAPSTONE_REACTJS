// src/pages/HomeTemplate/_components/Footer/index.jsx
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0b0b1a] border-t border-white/10">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-10 lg:py-14">
        <div className="md:flex md:justify-between">
          {/* Logo + mô tả */}
          <div className="mb-8 md:mb-0 md:max-w-xs">
            <NavLink
              to="/"
              className="flex items-center space-x-2 rtl:space-x-reverse"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                <svg
                  className="w-3.5 h-3.5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="text-2xl font-bold whitespace-nowrap bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                CyberMovie
              </span>
            </NavLink>
            <p className="mt-4 text-sm text-gray-400 leading-relaxed">
              Đặt vé xem phim trực tuyến: chọn phim, chọn suất, chọn ghế và hoàn
              tất chỉ trong vài phút.
            </p>
          </div>

          {/* Cột link */}
          <div className="grid grid-cols-2 gap-8 sm:gap-16">
            <div>
              <h2 className="mb-5 text-sm font-semibold text-white uppercase">
                Khám phá
              </h2>
              <ul className="text-gray-400 font-medium space-y-3 text-sm">
                <li>
                  <NavLink
                    to="/"
                    className="hover:text-white transition-colors"
                  >
                    Trang chủ
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/list-movie"
                    className="hover:text-white transition-colors"
                  >
                    Danh sách phim
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/cinema"
                    className="hover:text-white transition-colors"
                  >
                    Cụm rạp
                  </NavLink>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-5 text-sm font-semibold text-white uppercase">
                Tài khoản
              </h2>
              <ul className="text-gray-400 font-medium space-y-3 text-sm">
                <li>
                  <NavLink
                    to="/dang-nhap"
                    className="hover:text-white transition-colors"
                  >
                    Đăng nhập
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/dang-ky"
                    className="hover:text-white transition-colors"
                  >
                    Đăng ký
                  </NavLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="my-8 border-white/10" />

        {/* Copyright */}
        <div className="text-center">
          <span className="text-sm text-gray-500">
            © 2026 CyberMovie. Dự án capstone (đồ án tốt nghiệp - dự án cuối
            khoá) — dữ liệu phim lấy từ API CyberSoft.
          </span>
        </div>
      </div>
    </footer>
  );
}
