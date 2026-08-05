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

  if (dangTai) {
    return (
      <div className="h-72 w-full animate-pulse bg-white/5 sm:h-96 md:h-[28rem]" />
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
    <div id="banner-phim" className="relative w-full overflow-hidden">
      {/* Carousel wrapper */}
      <div className="relative h-72 overflow-hidden sm:h-96 md:h-[28rem]">
        {DANH_SACH_SLIDE.map((slide, index) => (
          <div
            key={slide.tenPhim}
            className={`${index === viTri ? "" : "hidden"} duration-700 ease-in-out`}
          >
            <img
              src={slide.hinhAnh}
              alt={slide.tenPhim}
              className="absolute block h-full w-full -translate-x-1/2 top-0 left-1/2 object-cover"
            />
            {/* Overlay tối để chữ dễ đọc */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b1a] via-[#0b0b1a]/40 to-transparent" />

            <div className="absolute inset-0 flex items-end">
              <div className="mx-auto w-full max-w-screen-xl px-4 pb-10 sm:px-6 lg:px-8">
                <span className="mb-3 inline-block rounded-md bg-orange-500 px-2 py-1 text-xs font-bold text-white">
                  🔥 ĐANG CHIẾU
                </span>
                <h2 className="max-w-xl text-2xl font-extrabold text-white sm:text-4xl">
                  {slide.tenPhim}
                </h2>
                <p className="mt-2 max-w-lg text-sm text-gray-300 sm:text-base">
                  {slide.moTa}
                </p>
                <Link
                  to={`/list-movie/${slide.maPhim}`}
                  className="mt-5 inline-block rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-purple-500 hover:to-blue-500"
                >
                  Đặt vé ngay
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chấm chỉ vị trí slide */}
      <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 space-x-2">
        {DANH_SACH_SLIDE.map((slide, index) => (
          <button
            key={slide.tenPhim}
            type="button"
            onClick={() => setViTriHienTai(index)}
            aria-current={index === viTri ? "true" : undefined}
            className={`h-2 w-2 rounded-full transition-colors ${index === viTri ? "bg-white" : "bg-white/40"}`}
            aria-label={`Đến slide ${slide.tenPhim}`}
          />
        ))}
      </div>

      {/* Nút điều hướng trái/phải */}
      <button
        type="button"
        onClick={veSlideTruoc}
        className="absolute top-0 start-0 z-30 flex h-full items-center justify-center px-4 cursor-pointer group focus:outline-none"
      >
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 group-hover:bg-white/20 group-focus:outline-none">
          <svg
            className="h-4 w-4 text-white rtl:rotate-180"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="m15 19-7-7 7-7"
            />
          </svg>
          <span className="sr-only">Slide trước</span>
        </span>
      </button>
      <button
        type="button"
        onClick={veSlideSau}
        className="absolute top-0 end-0 z-30 flex h-full items-center justify-center px-4 cursor-pointer group focus:outline-none"
      >
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 group-hover:bg-white/20 group-focus:outline-none">
          <svg
            className="h-4 w-4 text-white rtl:rotate-180"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="m9 5 7 7-7 7"
            />
          </svg>
          <span className="sr-only">Slide tiếp</span>
        </span>
      </button>
    </div>
  );
}
