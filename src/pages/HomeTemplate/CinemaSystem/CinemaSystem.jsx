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
    <section className="mx-auto w-full max-w-screen-xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          Hệ thống rạp
        </h1>
        <p className="mt-2 text-sm text-gray-400 sm:text-base">
          Các cụm rạp đang hợp tác với CyberMovie.
        </p>
      </div>

      {dangTai && (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="aspect-square animate-pulse rounded-xl bg-white/5"
            />
          ))}
        </div>
      )}

      {loi && !dangTai && (
        <p role="alert" className="mt-8 text-center text-sm text-red-400">
          Không tải được hệ thống rạp. {loi}
        </p>
      )}

      {!dangTai && !loi && danhSachHeThongRap && (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {danhSachHeThongRap.map((heThongRap) => (
            <div
              key={heThongRap.maHeThongRap}
              className="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-center transition-colors hover:border-purple-500/50"
            >
              <img
                src={heThongRap.logo}
                alt={heThongRap.tenHeThongRap}
                className="h-16 w-16 rounded-lg bg-white/90 object-contain p-1.5"
              />
              <span className="text-sm font-medium text-white">
                {heThongRap.tenHeThongRap}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
