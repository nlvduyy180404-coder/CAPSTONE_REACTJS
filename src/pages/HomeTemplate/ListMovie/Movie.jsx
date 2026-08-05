import { Link } from "react-router-dom";

export default function Movie({ phim }) {
  const { maPhim, tenPhim, hinhAnh, danhGia, hot } = phim;

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-colors hover:border-purple-500/50">
      {/* Poster */}
      <div className="relative aspect-[2/3] w-full overflow-hidden">
        <img
          src={hinhAnh}
          alt={tenPhim}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Badge HOT */}
        {hot && (
          <span className="absolute left-2 top-2 flex items-center gap-1 rounded-md bg-orange-500 px-2 py-1 text-[11px] font-bold text-white shadow">
            🔥 HOT
          </span>
        )}

        {/* Badge đánh giá */}
        <span className="absolute right-2 top-2 flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 text-[11px] font-bold text-yellow-400">
          ★ {danhGia}
        </span>

        <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/80 via-black/10 to-transparent p-3 opacity-100 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100">
          <Link to={`/list-movie/${maPhim}`}>
            <button
              type="button"
              className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-2 text-xs font-semibold text-white transition-all hover:from-purple-500 hover:to-blue-500 sm:text-sm"
            >
              Xem chi tiết
            </button>
          </Link>
        </div>
      </div>

      {/* Tên phim */}
      <div className="p-3">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-white sm:text-base">
          {tenPhim}
        </h3>
      </div>
    </div>
  );
}
