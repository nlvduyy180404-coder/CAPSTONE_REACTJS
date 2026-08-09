import { Link } from "react-router-dom";

export default function Movie({ phim }) {
  const { maPhim, tenPhim, hinhAnh, danhGia, hot } = phim;

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/5 movie-card-hover">
      {/* Poster */}
      <div className="relative aspect-[2/3] w-full overflow-hidden">
        <img
          src={hinhAnh}
          alt={tenPhim}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/400x600/0b0b1a/f97316?text=CYBER+MOVIE";
          }}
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

        <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/90 via-black/30 to-transparent p-3 opacity-100 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100">
          <Link to={`/list-movie/${maPhim}`} className="w-full">
            <button
              type="button"
              className="w-full rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 px-3 py-2.5 text-xs font-semibold text-white transition-all hover:from-orange-400 hover:to-amber-400 sm:text-sm box-glow"
            >
              MUA VÉ NGAY
            </button>
          </Link>
        </div>
      </div>

      {/* Tên phim */}
      <div className="p-4 text-center">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-white sm:text-base text-glow">
          {tenPhim}
        </h3>
      </div>
    </div>
  );
}
