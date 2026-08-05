import { useState } from "react";
import { Link } from "react-router-dom";

function dinhDangNgayGio(ngayChieuGioChieu) {
  const ngay = new Date(ngayChieuGioChieu);
  const gio = String(ngay.getHours()).padStart(2, "0");
  const phut = String(ngay.getMinutes()).padStart(2, "0");
  const ngayTrongThang = String(ngay.getDate()).padStart(2, "0");
  const thang = String(ngay.getMonth() + 1).padStart(2, "0");
  return `${gio}:${phut} - ${ngayTrongThang}/${thang}`;
}

export default function ShowTimeTabs({ danhSachHeThongRapChieu }) {
  const [viTriHeThong, setViTriHeThong] = useState(0);

  if (!danhSachHeThongRapChieu || danhSachHeThongRapChieu.length === 0) {
    return (
      <p className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center text-sm text-gray-400">
        Phim hiện chưa có lịch chiếu.
      </p>
    );
  }

  const heThongDangChon = danhSachHeThongRapChieu[viTriHeThong];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
      <div className="flex gap-2 overflow-x-auto border-b border-white/10 pb-3">
        {danhSachHeThongRapChieu.map((heThongRap, index) => (
          <button
            key={heThongRap.maHeThongRap}
            type="button"
            onClick={() => setViTriHeThong(index)}
            className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              index === viTriHeThong
                ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white"
                : "text-gray-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            <img
              src={heThongRap.logo}
              alt=""
              aria-hidden="true"
              className="h-5 w-5 rounded bg-white/90 object-contain"
            />
            {heThongRap.tenHeThongRap}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-5">
        {heThongDangChon.cumRapChieu.map((cumRap) => (
          <div key={cumRap.maCumRap}>
            <h3 className="font-semibold text-white">{cumRap.tenCumRap}</h3>
            <p className="mt-0.5 text-xs text-gray-400">📍 {cumRap.diaChi}</p>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {cumRap.lichChieuPhim.map((lichChieu) => (
                <Link
                  key={lichChieu.maLichChieu}
                  to={`/booking/${lichChieu.maLichChieu}`}
                  className="rounded-lg border border-white/10 px-3 py-2 text-center transition-colors hover:border-purple-500 hover:bg-white/10"
                >
                  <div className="font-semibold text-white">
                    {dinhDangNgayGio(lichChieu.ngayChieuGioChieu)}
                  </div>
                  <div className="mt-0.5 text-xs text-gray-400">
                    {lichChieu.giaVe.toLocaleString("vi-VN")}đ
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
