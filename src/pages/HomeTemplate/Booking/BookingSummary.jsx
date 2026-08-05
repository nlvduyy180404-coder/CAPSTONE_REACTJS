export default function BookingSummary({
  thongTinPhim,
  danhSachGheDaChon,
  dangDat,
  loiDat,
  datVeThanhCong,
  onDatVe,
  onBoChonGhe,
}) {
  const tongTien = danhSachGheDaChon.reduce(
    (tong, ghe) => tong + ghe.giaVe,
    0,
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
      <div className="flex gap-3">
        <img
          src={thongTinPhim.hinhAnh}
          alt={thongTinPhim.tenPhim}
          className="h-24 w-16 shrink-0 rounded-lg object-cover"
        />
        <div>
          <h3 className="font-semibold text-white">{thongTinPhim.tenPhim}</h3>
          <p className="mt-1 text-xs text-gray-400">
            📍 {thongTinPhim.tenCumRap} - {thongTinPhim.tenRap}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            🗓 {thongTinPhim.ngayChieu} · {thongTinPhim.gioChieu}
          </p>
        </div>
      </div>

      <hr className="my-4 border-white/10" />

      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-400">Ghế đã chọn</span>
        <span className="font-medium text-white">
          {danhSachGheDaChon.map((ghe) => ghe.tenGhe).join(", ") ||
            "Chưa chọn ghế"}
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between text-sm">
        <span className="text-gray-400">Số lượng</span>
        <span className="font-medium text-white">
          {danhSachGheDaChon.length} ghế
        </span>
      </div>

      <hr className="my-4 border-white/10" />

      <div className="flex items-center justify-between">
        <span className="text-gray-300">Tổng tiền</span>
        <span className="text-lg font-bold text-white">
          {tongTien.toLocaleString("vi-VN")}đ
        </span>
      </div>

      {datVeThanhCong && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-center text-sm text-green-400"
        >
          Đặt vé thành công!
        </p>
      )}
      {loiDat && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-center text-sm text-red-400"
        >
          {loiDat}
        </p>
      )}

      <button
        type="button"
        onClick={onDatVe}
        disabled={dangDat || danhSachGheDaChon.length === 0}
        className="mt-5 w-full rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 py-2.5 text-sm font-semibold text-white transition-all hover:from-purple-500 hover:to-blue-500 disabled:opacity-60"
      >
        {dangDat ? "Đang xử lý..." : "Xác nhận đặt vé"}
      </button>
      <button
        type="button"
        onClick={onBoChonGhe}
        disabled={danhSachGheDaChon.length === 0}
        className="mt-2 w-full rounded-lg border border-white/10 py-2.5 text-sm font-medium text-gray-300 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-50"
      >
        Bỏ chọn ghế
      </button>
    </div>
  );
}
