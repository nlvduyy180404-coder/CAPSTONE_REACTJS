import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { dangXuat } from "../Login/slice";

const navLinkClass = ({ isActive }) =>
  isActive
    ? "text-white font-medium"
    : "text-gray-300 hover:text-white transition-colors";

const mobileNavLinkClass = ({ isActive }) =>
  isActive
    ? "block py-2 text-white font-medium"
    : "block py-2 text-gray-300 hover:text-white transition-colors";

export default function Header() {
  const dispatch = useDispatch();
  const { nguoiDungHienTai } = useSelector((state) => state.dangNhapReducer);
  const tenHienThi = nguoiDungHienTai?.hoTen || nguoiDungHienTai?.taiKhoan;

  const xuLyDangXuat = () => {
    dispatch(dangXuat());
  };

  return (
    <nav className="bg-[#0b0b1a] fixed w-full z-20 top-0 start-0 border-b border-white/10">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center space-x-2 rtl:space-x-reverse"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <span className="self-center text-xl font-bold whitespace-nowrap bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            CyberMovie
          </span>
        </NavLink>

        {/* Nav links - giữa navbar, chỉ desktop */}
        <div className="hidden md:flex items-center space-x-8 font-medium">
          <NavLink to="/" className={navLinkClass}>
            Trang chủ
          </NavLink>
          <NavLink to="/list-movie" className={navLinkClass}>
            Phim
          </NavLink>
          <NavLink to="/cinema-system" className={navLinkClass}>
            Cụm rạp
          </NavLink>
        </div>

        <div className="flex items-center md:order-2 space-x-4 rtl:space-x-reverse">
          {nguoiDungHienTai ? (
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-1.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-500 text-xs font-bold text-white">
                  {tenHienThi?.charAt(0).toUpperCase()}
                </span>
                <span className="max-w-[10rem] truncate text-sm font-medium text-white">
                  {tenHienThi}
                </span>
              </div>
              <button
                type="button"
                onClick={xuLyDangXuat}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center space-x-4">
              <NavLink
                to="/dang-ky"
                className="text-gray-200 hover:text-white font-medium text-sm"
              >
                Đăng ký
              </NavLink>

              <NavLink
                to="/dang-nhap"
                className="text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 font-medium text-sm rounded-lg px-4 py-2 transition-all"
              >
                Đăng nhập
              </NavLink>
            </div>
          )}

          <button
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-300 rounded-lg md:hidden hover:bg-white/10 focus:outline-none"
            aria-controls="navbar-sticky"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth={2}
                d="M5 7h14M5 12h14M5 17h14"
              />
            </svg>
          </button>
        </div>

        <div className="hidden flex-col w-full md:hidden" id="navbar-sticky">
          <ul className="flex flex-col mt-4 pt-4 font-medium border-t border-white/10">
            <li>
              <NavLink to="/" className={mobileNavLinkClass}>
                Trang chủ
              </NavLink>
            </li>
            <li>
              <NavLink to="/list-movie" className={mobileNavLinkClass}>
                Phim
              </NavLink>
            </li>
            <li>
              <NavLink to="/cinema-system" className={mobileNavLinkClass}>
                Cụm rạp
              </NavLink>
            </li>
          </ul>

          <div className="flex flex-col space-y-3 py-4 border-t border-white/10">
            {nguoiDungHienTai ? (
              <>
                <div className="flex items-center gap-2 px-1">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-500 text-xs font-bold text-white">
                    {tenHienThi?.charAt(0).toUpperCase()}
                  </span>
                  <span className="truncate text-sm font-medium text-white">
                    {tenHienThi}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={xuLyDangXuat}
                  className="text-center text-gray-200 hover:text-white font-medium text-sm py-2"
                >
                  Đăng xuất
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/dang-nhap"
                  className="text-center text-white bg-gradient-to-r from-purple-600 to-blue-600 font-medium text-sm rounded-lg px-4 py-2.5"
                >
                  Đăng nhập
                </NavLink>
                <NavLink
                  to="/dang-ky"
                  className="text-center text-gray-200 hover:text-white font-medium text-sm py-2"
                >
                  Đăng ký
                </NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
