const DANH_SACH_LOI_ICH = [
  "Đặt vé nhanh chóng, chọn ghế trực quan",
  "Cập nhật phim mới và suất chiếu mỗi ngày",
  "Theo dõi lịch sử đặt vé của riêng bạn",
];

export default function KhungXacThuc({ tieuDe, moTa, children }) {
  return (
    <div className="mx-auto grid w-full max-w-screen-xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
      {/* Cột trái - trang trí, ẩn trên mobile */}
      <div className="hidden flex-col justify-center lg:flex">
        <span className="w-fit rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-purple-300">
          CyberMovie
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-white">
          Đặt vé xem phim
          <br />
          chưa bao giờ dễ đến thế
        </h1>
        <ul className="mt-8 space-y-4">
          {DANH_SACH_LOI_ICH.map((loiIch) => (
            <li key={loiIch} className="flex items-center gap-3 text-gray-300">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-xs text-white">
                ✓
              </span>
              {loiIch}
            </li>
          ))}
        </ul>
      </div>

      {/* Cột phải - form */}
      <div className="flex flex-col justify-center">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-white">{tieuDe}</h2>
          {moTa && <p className="mt-1.5 text-sm text-gray-400">{moTa}</p>}

          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
