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
    <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/10 h-fit sticky top-24 shadow-2xl">
      <div className="flex gap-4 items-center">
        <img
          src={thongTinPhim.hinhAnh}
          alt={thongTinPhim.tenPhim}
          className="h-28 w-20 shrink-0 rounded-xl object-cover shadow-lg border border-white/5"
        />
        <div className="flex-1">
          <h3 className="font-bold text-white text-lg line-clamp-2 text-glow">{thongTinPhim.tenPhim}</h3>
          <p className="mt-2 text-[13px] text-gray-300 flex items-center gap-1.5">
            <span className="text-orange-400">📍</span> {thongTinPhim.tenCumRap} - {thongTinPhim.tenRap}
          </p>
          <p className="mt-1 text-[13px] text-gray-300 flex items-center gap-1.5">
            <span className="text-orange-400">🗓</span> {thongTinPhim.ngayChieu} · <span className="font-bold text-white bg-white/10 px-2 py-0.5 rounded">{thongTinPhim.gioChieu}</span>
          </p>
        </div>
      </div>

      <hr className="my-6 border-white/10" />

      <div className="space-y-4">
        <div className="flex items-start justify-between text-sm">
          <span className="text-gray-400 mt-1">Ghế đã chọn</span>
          <div className="flex-1 ml-4 flex flex-wrap gap-1.5 justify-end">
            {danhSachGheDaChon.length > 0 ? (
              danhSachGheDaChon.map((ghe) => (
                <span key={ghe.maGhe} className="bg-orange-500/20 border border-orange-500/50 text-orange-400 px-2 py-1 rounded text-xs font-bold">
                  {ghe.tenGhe}
                </span>
              ))
            ) : (
              <span className="text-gray-500 italic">Chưa chọn ghế</span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Số lượng</span>
          <span className="font-bold text-white">
            {danhSachGheDaChon.length} vé
          </span>
        </div>
      </div>

      <hr className="my-6 border-white/10" />

      <div className="flex items-center justify-between">
        <span className="text-gray-400 font-medium">Tổng tiền</span>
        <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300 text-glow">
          {tongTien.toLocaleString("vi-VN")}đ
        </span>
      </div>

      {datVeThanhCong && (
        <div className="mt-6 rounded-xl border border-green-500/50 bg-green-500/10 p-4 text-center glass-panel">
          <p className="text-sm font-bold text-green-400">🎉 Đặt vé thành công!</p>
          <p className="text-xs text-green-300 mt-1">Mã vé đã được gửi vào email.</p>
        </div>
      )}
      
      {loiDat && (
        <p role="alert" className="mt-6 rounded-xl border border-red-500/50 bg-red-500/10 p-4 text-center text-sm font-medium text-red-400 glass-panel">
          {loiDat}
        </p>
      )}

      <div className="mt-8 space-y-3">
        <button
          type="button"
          onClick={onDatVe}
          disabled={dangDat || danhSachGheDaChon.length === 0}
          className="w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500 py-3.5 text-sm font-bold text-white transition-all hover:from-orange-400 hover:to-amber-400 disabled:opacity-50 disabled:hover:from-orange-500 disabled:hover:to-amber-500 box-glow transform hover:-translate-y-0.5 shadow-[0_0_20px_rgba(249,115,22,0.3)] flex items-center justify-center gap-2"
        >
          {dangDat ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ĐANG XỬ LÝ...
            </>
          ) : "XÁC NHẬN ĐẶT VÉ"}
        </button>
        <button
          type="button"
          onClick={onBoChonGhe}
          disabled={danhSachGheDaChon.length === 0}
          className="w-full rounded-full border border-white/10 py-3.5 text-sm font-bold text-gray-400 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-30"
        >
          BỎ CHỌN
        </button>
      </div>
    </div>
  );
}
