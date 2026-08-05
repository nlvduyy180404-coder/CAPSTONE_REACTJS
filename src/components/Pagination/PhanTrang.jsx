// Minh hoạ giao diện phân trang tĩnh: trang hiện tại = 3 / tổng 8 trang

export default function PhanTrang({
  danhSachSauLoc,
  danhSachTrangHienTai,
  xuLyDoiTrang,
  tongSoTrang,
  SO_PHIM_MOI_TRANG,
  trangHienTai,
}) {
  const TRANG_HIEN_TAI = trangHienTai;
  const DANH_SACH_NUT = Array.from({ length: tongSoTrang }, (_, i) => i + 1);
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => xuLyDoiTrang(trangHienTai - 1)}
        disabled={trangHienTai === 1}
        className="rounded-lg border border-white/10 px-3 py-2 text-sm text-gray-300 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Trước
      </button>

      {DANH_SACH_NUT.map((nut) => (
        <button
          key={nut}
          onClick={() => xuLyDoiTrang(nut)}
          type="button"
          aria-current={nut === TRANG_HIEN_TAI ? "page" : undefined}
          className={`h-9 w-9 rounded-lg text-sm font-medium transition-colors ${
            nut === TRANG_HIEN_TAI
              ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
              : "text-gray-300 hover:bg-white/10"
          }`}
        >
          {nut}
        </button>
      ))}

      <button
        type="button"
        onClick={() => xuLyDoiTrang(trangHienTai - 1)}
        disabled={trangHienTai === tongSoTrang}
        className="rounded-lg border border-white/10 px-3 py-2 text-sm text-gray-300 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Sau
      </button>
    </div>
  );
}
