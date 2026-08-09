import ShowTimeTabs from "./ShowTimeTabs";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect, useMemo, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { layChiTietPhim } from "./slice";

export default function DetailMovie() {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { dangTai, loi, chiTietPhim } = useSelector(
    (state) => state.chiTietPhimReducer,
  );
  useEffect(() => {
    dispatch(layChiTietPhim(id));
    window.scrollTo(0, 0);
  }, [dispatch, id]);

  function KhungChoChiTietPhim() {
    return (
      <div className="max-w-screen-xl mx-auto px-4 py-24 animate-pulse h-screen">
        <div className="h-4 w-40 bg-white/10 rounded-sm mb-8" />
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-48 md:w-72 aspect-[2/3] bg-white/10 rounded-2xl mx-auto md:mx-0 shrink-0" />
          <div className="flex-1 space-y-4 pt-2">
            <div className="h-10 bg-white/10 rounded-sm w-2/3" />
            <div className="h-6 bg-white/10 rounded-sm w-1/3" />
            <div className="h-4 bg-white/10 rounded-sm w-full mt-8" />
            <div className="h-4 bg-white/10 rounded-sm w-full" />
            <div className="h-4 bg-white/10 rounded-sm w-3/4" />
          </div>
        </div>
      </div>
    );
  }

  function layLinkNhungYoutube(duongDan) {
    if (!duongDan) return null;
    const ketQuaKhop = duongDan.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/,
    );
    return ketQuaKhop ? `https://www.youtube.com/embed/${ketQuaKhop[1]}` : null;
  }

  if (dangTai) {
    return <KhungChoChiTietPhim />;
  }

  if (chiTietPhim) {
    return (
      <div className="relative min-h-screen pb-16">
        {/* Backdrop Background */}
        <div className="absolute top-0 left-0 w-full h-[80vh] overflow-hidden -z-20">
          <img 
            src={chiTietPhim.hinhAnh} 
            alt="backdrop" 
            className="w-full h-full object-cover opacity-30 blur-2xl scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/40 via-[#09090b]/80 to-[#09090b]"></div>
        </div>

        <div className="mx-auto w-full max-w-screen-xl px-4 pt-24 sm:px-6 lg:px-8 relative z-10">
          {/* Thông tin phim */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[360px_1fr]">
            
            {/* Poster */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group transform transition-transform hover:scale-[1.02]">
              <img
                src={chiTietPhim.hinhAnh}
                alt={chiTietPhim.tenPhim}
                className="aspect-[2/3] w-full object-cover"
              />
              {chiTietPhim.hot && (
                <span className="absolute left-3 top-3 rounded-md bg-orange-500/90 backdrop-blur-sm border border-orange-400 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                  🔥 HOT
                </span>
              )}
              <span className="absolute right-3 top-3 rounded-md bg-black/70 backdrop-blur-sm border border-white/10 px-3 py-1.5 text-xs font-bold text-yellow-400 flex items-center gap-1 shadow-lg">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                {chiTietPhim.danhGia}/10
              </span>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            {/* Nội dung chi tiết */}
            <div className="pt-4 lg:pt-10">
              <h1 className="text-3xl font-black text-white sm:text-5xl lg:text-6xl text-glow uppercase tracking-wide leading-tight mb-6">
                {chiTietPhim.tenPhim}
              </h1>

              <div className="flex flex-wrap gap-4 text-sm font-medium text-gray-300 mb-8">
                <span className="flex items-center gap-2 rounded-full glass-panel px-4 py-2 border border-white/10 shadow-sm">
                  <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  120 phút
                </span>
                <span className="flex items-center gap-2 rounded-full glass-panel px-4 py-2 border border-white/10 shadow-sm">
                  <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  {new Date(chiTietPhim.ngayKhoiChieu).toLocaleDateString('vi-VN')}
                </span>
                <span className="flex items-center gap-2 rounded-full glass-panel px-4 py-2 border border-white/10 shadow-sm">
                  <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" /></svg>
                  Hành động / Viễn tưởng
                </span>
              </div>

              <div className="glass-panel p-6 rounded-2xl mb-8 relative">
                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                  Nội dung phim
                </h3>
                <p className="leading-relaxed text-gray-300 text-[15px]">
                  {chiTietPhim.moTa}
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => document.getElementById('lich-chieu').scrollIntoView({ behavior: 'smooth' })}
                  className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-3.5 text-base font-bold text-white transition-all hover:from-orange-400 hover:to-amber-400 box-glow transform hover:-translate-y-1 shadow-[0_0_20px_rgba(249,115,22,0.4)] flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
                  MUA VÉ NGAY
                </button>
              </div>

              {/* Trailer */}
              {layLinkNhungYoutube(chiTietPhim.trailer) && (
                <div className="mt-12">
                  <h3 className="text-lg font-bold text-white mb-4">Trailer</h3>
                  <div className="overflow-hidden rounded-2xl border border-white/10 glass-panel shadow-xl">
                    <iframe
                      className="aspect-video w-full"
                      src={layLinkNhungYoutube(chiTietPhim.trailer)}
                      title={`Trailer ${chiTietPhim.tenPhim}`}
                      allowFullScreen
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Lịch chiếu */}
          <div id="lich-chieu" className="mt-20 pt-10 border-t border-white/10">
            <h2 className="mb-8 text-3xl font-black text-white text-center uppercase tracking-wider text-glow">
              Lịch chiếu
            </h2>
            <div className="glass-panel p-2 sm:p-6 rounded-2xl border border-white/10 shadow-2xl">
              <ShowTimeTabs danhSachHeThongRapChieu={chiTietPhim.heThongRapChieu} />
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return null;
}
