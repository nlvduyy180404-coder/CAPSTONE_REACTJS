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
  }, [dispatch, id]);
  function KhungChoChiTietPhim() {
    return (
      <div className="max-w-screen-xl mx-auto px-4 py-10 animate-pulse">
        <div className="h-4 w-40 bg-neutral-secondary-medium rounded-sm mb-8" />
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-48 md:w-72 aspect-[2/3] bg-neutral-secondary-medium rounded-base mx-auto md:mx-0 shrink-0" />
          <div className="flex-1 space-y-4 pt-2">
            <div className="h-8 bg-neutral-secondary-medium rounded-sm w-2/3" />
            <div className="h-4 bg-neutral-secondary-medium rounded-sm w-1/3" />
            <div className="h-4 bg-neutral-secondary-medium rounded-sm w-full" />
            <div className="h-4 bg-neutral-secondary-medium rounded-sm w-full" />
            <div className="h-4 bg-neutral-secondary-medium rounded-sm w-3/4" />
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
      <div className="mx-auto w-full max-w-screen-xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        {/* Thông tin phim */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-white/10">
            <img
              src={chiTietPhim.hinhAnh}
              alt={chiTietPhim.tenPhim}
              className="aspect-[2/3] w-full object-cover"
            />
            {chiTietPhim.hot && (
              <span className="absolute left-3 top-3 rounded-md bg-orange-500 px-2 py-1 text-xs font-bold text-white">
                🔥 HOT
              </span>
            )}
            <span className="absolute right-3 top-3 rounded-md bg-black/70 px-2 py-1 text-xs font-bold text-yellow-400">
              ★ {chiTietPhim.danhGia}
            </span>
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-white sm:text-4xl">
              {chiTietPhim.tenPhim}
            </h1>

            <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-400">
              <span className="rounded-lg border border-white/10 px-3 py-1.5">
                ⏱ {chiTietPhim.thoiLuong}
              </span>
              <span className="rounded-lg border border-white/10 px-3 py-1.5">
                📅 {chiTietPhim.ngayKhoiChieu}
              </span>
              <span className="rounded-lg border border-white/10 px-3 py-1.5">
                🎭 {chiTietPhim.theLoai}
              </span>
            </div>

            <p className="mt-5 leading-relaxed text-gray-300">
              {chiTietPhim.moTa}
            </p>

            <button
              type="button"
              className="mt-6 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:from-purple-500 hover:to-blue-500"
            >
              Đặt vé ngay
            </button>

            {/* Trailer */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
              <iframe
                className="aspect-video w-full"
                src={layLinkNhungYoutube(chiTietPhim.trailer)}
                title={`Trailer ${chiTietPhim.tenPhim}`}
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Lịch chiếu */}
        <div className="mt-10">
          <h2 className="mb-4 text-xl font-bold text-white">Lịch chiếu</h2>
          <ShowTimeTabs danhSachHeThongRapChieu={chiTietPhim.heThongRapChieu} />
        </div>
      </div>
    );
  }
}
