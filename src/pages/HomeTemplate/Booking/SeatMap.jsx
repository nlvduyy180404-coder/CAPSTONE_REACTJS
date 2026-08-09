import Seat from "./Seat";

const SO_GHE_MOI_HANG = 16;

export default function SeatMap({ danhSachGhe, danhSachGheDaChon, onChonGhe }) {
  const maGheDaChon = new Set(danhSachGheDaChon.map((ghe) => ghe.maGhe));

  const danhSachHang = [];
  for (let i = 0; i < danhSachGhe.length; i += SO_GHE_MOI_HANG) {
    danhSachHang.push(danhSachGhe.slice(i, i + SO_GHE_MOI_HANG));
  }

  return (
    <div className="rounded-3xl glass-panel p-5 sm:p-10 border border-white/5 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-orange-500/10 blur-[100px] pointer-events-none"></div>

      {/* Màn hình */}
      <div className="relative mx-auto mb-16 h-2 w-full max-w-2xl rounded-full bg-gradient-to-r from-orange-600/0 via-orange-300 to-orange-600/0 shadow-[0_15px_50px_rgba(249,115,22,0.3)]">
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm font-bold tracking-[0.5em] text-white/40 drop-shadow-md">
          MÀN HÌNH
        </div>
      </div>

      <div className="flex flex-col items-center gap-2 sm:gap-3 overflow-x-auto pb-4">
        {danhSachHang.map((hang, chiSoHang) => (
          <div key={chiSoHang} className="flex gap-2 sm:gap-3">
            {hang.map((ghe) => {
              let trangThai = "trong";
              if (ghe.daDat) trangThai = "daDat";
              else if (maGheDaChon.has(ghe.maGhe)) trangThai = "dangChon";

              return (
                <Seat
                  key={ghe.maGhe}
                  soGhe={ghe.tenGhe}
                  trangThai={trangThai}
                  onClick={() => onChonGhe(ghe)}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* Chú thích */}
      <div className="mt-12 flex flex-wrap justify-center gap-8 border-t border-white/10 pt-6 text-[13px] font-medium text-gray-400">
        <span className="flex items-center gap-3">
          <span className="h-5 w-5 rounded-t-lg rounded-b-sm border border-white/20 bg-white/5 shadow-sm" /> Ghế
          trống
        </span>
        <span className="flex items-center gap-3">
          <span className="h-5 w-5 rounded-t-lg rounded-b-sm bg-gradient-to-br from-orange-500 to-amber-500 shadow-[0_0_10px_rgba(249,115,22,0.6)]" />{" "}
          Đang chọn
        </span>
        <span className="flex items-center gap-3 relative">
          <span className="h-5 w-5 rounded-t-lg rounded-b-sm border border-[#1a1a24] bg-[#1a1a24] relative overflow-hidden before:absolute before:inset-0 before:bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxsaW5lIHgxPSIwIiB5MT0iMCIgeDI9IjEwMCUiIHkyPSIxMDAlIiBzdHJva2U9IiMzZjNmNWEiIHN0cm9rZS13aWR0aD0iMS41Ii8+PGxpbmUgeDE9IjEwMCUiIHkxPSIwIiB4Mj0iMCIgeTI9IjEwMCUiIHN0cm9rZT0iIzNmM2Y1YSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz48L3N2Zz4=')] before:bg-no-repeat before:bg-center before:opacity-30" />{" "}
          Đã đặt
        </span>
      </div>
    </div>
  );
}
