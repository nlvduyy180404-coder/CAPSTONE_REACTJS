import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { layHeThongRap } from "./slice";

export default function CinemaSystem() {
  const dispatch = useDispatch();
  const { danhSachHeThongRap, dangTai, loi } = useSelector(
    (state) => state.danhSachHeThongRapReducer,
  );

  useEffect(() => {
    if (!danhSachHeThongRap && !dangTai && !loi) {
      dispatch(layHeThongRap());
    }
  }, [dispatch, danhSachHeThongRap, dangTai, loi]);

  return (
    <section className="mx-auto w-full max-w-screen-xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 relative">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-64 bg-orange-600/10 blur-[120px] pointer-events-none -z-10"></div>

      <div className="text-center mb-16 relative">
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-wider text-glow mb-4">
          Hệ thống <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Cụm Rạp</span>
        </h1>
        <p className="text-base text-gray-400 max-w-2xl mx-auto">
          Khám phá mạng lưới rạp chiếu phim hiện đại với công nghệ âm thanh, hình ảnh đỉnh cao đang hợp tác cùng CyberMovie.
        </p>
      </div>

      {dangTai && (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="aspect-[4/5] animate-pulse rounded-2xl bg-white/5 border border-white/5"
            />
          ))}
        </div>
      )}

      {loi && !dangTai && (
        <p role="alert" className="text-center text-sm font-medium text-red-400 bg-red-500/10 border border-red-500/20 py-4 rounded-xl max-w-lg mx-auto glass-panel">
          Không tải được hệ thống rạp. {loi}
        </p>
      )}

      {!dangTai && !loi && danhSachHeThongRap && (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6">
          {danhSachHeThongRap.map((heThongRap, index) => (
            <div
              key={heThongRap.maHeThongRap}
              className="group flex flex-col items-center justify-center gap-4 rounded-2xl glass-panel p-6 text-center transition-all duration-300 hover:border-orange-500/50 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(249,115,22,0.15)] relative overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Highlight gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

              <div className="relative">
                <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img
                  src={heThongRap.logo}
                  alt={heThongRap.tenHeThongRap}
                  className="h-20 w-20 rounded-full bg-white object-contain p-2 shadow-lg relative z-10 transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <span className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors uppercase tracking-wide">
                {heThongRap.tenHeThongRap}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
