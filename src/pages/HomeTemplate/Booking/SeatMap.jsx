import Seat from "./Seat";

const SO_GHE_MOI_HANG = 16;

export default function SeatMap({ danhSachGhe, danhSachGheDaChon, onChonGhe }) {
  const maGheDaChon = new Set(danhSachGheDaChon.map((ghe) => ghe.maGhe));

  const danhSachHang = [];
  for (let i = 0; i < danhSachGhe.length; i += SO_GHE_MOI_HANG) {
    danhSachHang.push(danhSachGhe.slice(i, i + SO_GHE_MOI_HANG));
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
      {/* Màn hình */}
      <div className="mx-auto mb-2 h-2 w-3/4 rounded-full bg-gradient-to-r from-purple-600/40 via-blue-600/40 to-purple-600/40" />
      <p className="mb-6 text-center text-xs tracking-widest text-gray-500">
        MÀN HÌNH
      </p>

      <div className="flex flex-col items-center gap-2 overflow-x-auto">
        {danhSachHang.map((hang, chiSoHang) => (
          <div key={chiSoHang} className="flex gap-1.5 sm:gap-2">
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
      <div className="mt-8 flex flex-wrap justify-center gap-5 border-t border-white/10 pt-5 text-xs text-gray-400">
        <span className="flex items-center gap-2">
          <span className="h-4 w-4 rounded border border-white/20" /> Ghế
          trống
        </span>
        <span className="flex items-center gap-2">
          <span className="h-4 w-4 rounded bg-gradient-to-r from-purple-600 to-blue-600" />{" "}
          Đang chọn
        </span>
        <span className="flex items-center gap-2">
          <span className="h-4 w-4 rounded border border-white/5 bg-white/5" />{" "}
          Đã đặt
        </span>
      </div>
    </div>
  );
}
