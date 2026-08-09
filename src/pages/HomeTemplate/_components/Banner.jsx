import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { layDanhSachPhim } from "../ListMovie/slice";
import { useEffect, useMemo, useState } from "react";

export default function Banner() {
  const dispatch = useDispatch();
  const { danhSachPhim, dangTai, loi } = useSelector(
    (state) => state.danhSachPhimReducer,
  );

  useEffect(() => {
    if (!danhSachPhim && !dangTai && !loi) {
      dispatch(layDanhSachPhim());
    }
  }, [dispatch, danhSachPhim, dangTai, loi]);

  const DANH_SACH_SLIDE = useMemo(() => {
    if (!danhSachPhim) return [];

    const phimNoiBat = danhSachPhim.filter(
      (phim) => phim.hot && phim.dangChieu,
    );
    const nguon = phimNoiBat.length ? phimNoiBat : danhSachPhim;

    return nguon.slice(0, 3).map((phim) => ({
      maPhim: phim.maPhim,
      tenPhim: phim.tenPhim,
      moTa: phim.moTa,
      hinhAnh: phim.hinhAnh,
    }));
  }, [danhSachPhim]);

  const [viTriHienTai, setViTriHienTai] = useState(0);

  // Auto slide
  useEffect(() => {
    if (!DANH_SACH_SLIDE.length) return;
    const interval = setInterval(() => {
      setViTriHienTai((prev) => (prev + 1) % DANH_SACH_SLIDE.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [DANH_SACH_SLIDE.length]);

  if (dangTai) {
    return (
      <div className="h-screen w-full animate-pulse bg-white/5" />
    );
  }

  if (!DANH_SACH_SLIDE.length) {
    return null;
  }

  const viTri = viTriHienTai % DANH_SACH_SLIDE.length;

  const veSlideTruoc = () =>
    setViTriHienTai(
      (viTri - 1 + DANH_SACH_SLIDE.length) % DANH_SACH_SLIDE.length,
    );
  const veSlideSau = () =>
    setViTriHienTai((viTri + 1) % DANH_SACH_SLIDE.length);

  return (
    <div id="banner-phim" className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Carousel wrapper */}
      <div className="relative w-full h-full">
        {DANH_SACH_SLIDE.map((slide, index) => (
          <div
            key={slide.tenPhim}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === viTri ? "opacity-100 z-10" : "opacity-0 z-0"}`}
          >
            <div className="absolute inset-0">
              <img
                src={slide.hinhAnh}
                alt={slide.tenPhim}
                className="w-full h-full object-cover object-top scale-105"
                style={{
                  animation: index === viTri ? 'zoomIn 10s ease-out forwards' : 'none'
                }}
              />
            </div>
            
            {/* Cinematic Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/60 to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/20 to-transparent z-10" />

            <div className="absolute inset-0 z-20 flex items-center">
              <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 lg:px-8 pt-20">
                <div className="max-w-2xl transform transition-all duration-1000 translate-y-0 opacity-100">
                  <span className="mb-4 inline-block rounded-md bg-orange-500/20 border border-orange-500/50 px-3 py-1.5 text-xs font-bold text-orange-400 backdrop-blur-md box-glow">
                    🔥 ĐANG CHIẾU HOT
                  </span>
                  <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-4 leading-tight text-glow uppercase">
                    {slide.tenPhim}
                  </h2>
                  <p className="mt-4 text-base md:text-lg text-gray-300 leading-relaxed max-w-lg mb-8 line-clamp-3">
                    {slide.moTa}
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <Link
                      to={`/list-movie/${slide.maPhim}`}
                      className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-3.5 text-base font-bold text-white transition-all hover:from-orange-400 hover:to-amber-400 box-glow transform hover:-translate-y-1"
                    >
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
                      MUA VÉ NGAY
                    </Link>
                    <button className="inline-flex items-center justify-center rounded-full bg-white/10 border border-white/20 px-8 py-3.5 text-base font-bold text-white transition-all hover:bg-white/20 backdrop-blur-sm">
                      XEM TRAILER
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chấm chỉ vị trí slide */}
      <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 space-x-3">
        {DANH_SACH_SLIDE.map((slide, index) => (
          <button
            key={slide.tenPhim}
            type="button"
            onClick={() => setViTriHienTai(index)}
            aria-current={index === viTri ? "true" : undefined}
            className={`h-2 transition-all duration-300 rounded-full ${index === viTri ? "w-8 bg-orange-500" : "w-2 bg-white/40 hover:bg-white/60"}`}
            aria-label={`Đến slide ${slide.tenPhim}`}
          />
        ))}
      </div>

      {/* Nút điều hướng trái/phải */}
      <button
        type="button"
        onClick={veSlideTruoc}
        className="absolute top-1/2 -translate-y-1/2 left-4 z-30 flex items-center justify-center cursor-pointer group focus:outline-none"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/30 border border-white/10 group-hover:bg-orange-500/80 group-hover:border-orange-500 transition-all backdrop-blur-sm">
          <svg
            className="h-6 w-6 text-white rtl:rotate-180"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m15 19-7-7 7-7" />
          </svg>
        </span>
      </button>
      <button
        type="button"
        onClick={veSlideSau}
        className="absolute top-1/2 -translate-y-1/2 right-4 z-30 flex items-center justify-center cursor-pointer group focus:outline-none"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/30 border border-white/10 group-hover:bg-orange-500/80 group-hover:border-orange-500 transition-all backdrop-blur-sm">
          <svg
            className="h-6 w-6 text-white rtl:rotate-180"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m9 5 7 7-7 7" />
          </svg>
        </span>
      </button>

      <style jsx="true">{`
        @keyframes zoomIn {
          from { transform: scale(1.05); }
          to { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
