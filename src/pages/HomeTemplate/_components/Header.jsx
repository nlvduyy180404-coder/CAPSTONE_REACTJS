import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { dangXuat } from "../Login/slice";
import { useState, useEffect } from "react";

const navLinkClass = ({ isActive }) =>
  isActive
    ? "text-orange-500 font-bold border-b-2 border-orange-500 pb-1 text-glow"
    : "text-gray-300 hover:text-white transition-colors pb-1";

const mobileNavLinkClass = ({ isActive }) =>
  isActive
    ? "block py-2 text-orange-500 font-bold"
    : "block py-2 text-gray-300 hover:text-white transition-colors";

export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { nguoiDungHienTai } = useSelector((state) => state.dangNhapReducer);
  const tenHienThi = nguoiDungHienTai?.hoTen || nguoiDungHienTai?.taiKhoan;

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const xuLyDangXuat = () => {
    dispatch(dangXuat());
    navigate('/');
  };

  return (
    <nav className={`fixed w-full z-50 top-0 start-0 transition-all duration-300 ${isScrolled ? 'glass-panel shadow-lg py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 flex items-center justify-between">
        
        {/* LEFT: Logo */}
        <div className="flex-shrink-0 w-1/3 flex justify-start">
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center box-glow transition-transform group-hover:rotate-12">
              <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <span className="text-2xl font-black tracking-wider whitespace-nowrap bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent group-hover:text-glow transition-all">
              CYBER<span className="text-white">MOVIE</span>
            </span>
          </NavLink>
        </div>

        {/* CENTER: Nav Links (Desktop) */}
        <div className="hidden md:flex items-center justify-center space-x-12 font-medium text-[15px] w-1/3">
          <NavLink to="/" className={navLinkClass}>Trang chủ</NavLink>
          <NavLink to="/list-movie" className={navLinkClass}>Lịch chiếu</NavLink>
          <NavLink to="/cinema-system" className={navLinkClass}>Cụm rạp</NavLink>
        </div>

        {/* RIGHT: User Actions & Mobile Toggle */}
        <div className="flex items-center justify-end w-1/3 gap-4">
          {nguoiDungHienTai ? (
            <div className="hidden md:flex items-center gap-4">
              <NavLink to="/thongtincanhan" className="flex items-center gap-3 rounded-full bg-white/5 border border-white/10 pr-5 pl-1.5 py-1.5 hover:bg-white/10 transition-colors cursor-pointer group">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-sm font-bold text-white shadow-lg group-hover:scale-105 transition-transform">
                  {tenHienThi?.charAt(0).toUpperCase()}
                </span>
                <span className="max-w-[10rem] truncate text-sm font-semibold text-white group-hover:text-orange-400 transition-colors">
                  {tenHienThi}
                </span>
              </NavLink>
              <button
                type="button"
                onClick={xuLyDangXuat}
                className="text-sm font-medium text-gray-400 hover:text-red-400 transition-colors"
              >
                Đăng xuất
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-6">
              <NavLink to="/dang-ky" className="text-gray-300 hover:text-white font-semibold text-sm transition-colors">
                Đăng ký
              </NavLink>
              <NavLink to="/dang-nhap" className="text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 font-bold text-sm rounded-full px-7 py-2.5 shadow-[0_0_15px_rgba(249,115,22,0.4)] hover:shadow-[0_0_25px_rgba(249,115,22,0.6)] transition-all transform hover:-translate-y-0.5">
                Đăng nhập
              </NavLink>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-300 rounded-lg md:hidden hover:bg-white/10 focus:outline-none"
            aria-controls="navbar-sticky"
            aria-expanded="false"
          >
            <span className="sr-only">Mở menu</span>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className="hidden flex-col w-full md:hidden glass-panel mt-4 rounded-xl p-4 mx-4 border border-white/10" id="navbar-sticky">
        <ul className="flex flex-col space-y-2 font-medium">
          <li><NavLink to="/" className={mobileNavLinkClass}>Trang chủ</NavLink></li>
          <li><NavLink to="/list-movie" className={mobileNavLinkClass}>Lịch chiếu</NavLink></li>
          <li><NavLink to="/cinema-system" className={mobileNavLinkClass}>Cụm rạp</NavLink></li>
        </ul>

        <div className="flex flex-col space-y-4 pt-4 mt-4 border-t border-white/10">
          {nguoiDungHienTai ? (
            <>
              <NavLink to="/thongtincanhan" className="flex items-center gap-3 px-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-sm font-bold text-white">
                  {tenHienThi?.charAt(0).toUpperCase()}
                </span>
                <span className="truncate text-base font-medium text-white">{tenHienThi}</span>
              </NavLink>
              <button type="button" onClick={xuLyDangXuat} className="text-left px-2 text-red-400 font-medium py-2">
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <NavLink to="/dang-nhap" className="text-center text-white bg-gradient-to-r from-orange-500 to-amber-500 font-bold text-sm rounded-lg px-4 py-3">
                Đăng nhập
              </NavLink>
              <NavLink to="/dang-ky" className="text-center text-gray-300 hover:text-white font-medium text-sm py-2">
                Đăng ký
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
