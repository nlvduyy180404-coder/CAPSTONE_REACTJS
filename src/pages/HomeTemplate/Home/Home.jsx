import Banner from "../_components/Banner";
import ListMovie from "../ListMovie/ListMovie";
import CinemaSystem from "../CinemaSystem/CinemaSystem";
import { Link } from "react-router-dom";

const DANH_SACH_TINH_NANG = [
  {
    icon: "🎬",
    tieuDe: "Đa dạng phim",
    moTa: "Cập nhật liên tục phim đang chiếu và sắp chiếu từ mọi thể loại.",
  },
  {
    icon: "💺",
    tieuDe: "Chọn ghế tự do",
    moTa: "Xem sơ đồ ghế trực quan, chọn đúng vị trí bạn thích.",
  },
  {
    icon: "⚡",
    tieuDe: "Đặt vé nhanh chóng",
    moTa: "Hoàn tất đặt vé chỉ trong vài bước, không cần xếp hàng.",
  },
];

export default function Home() {
  return (
    <div>
      <Banner />

      <section className="mx-auto w-full max-w-screen-xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {DANH_SACH_TINH_NANG.map((tinhNang) => (
            <div
              key={tinhNang.tieuDe}
              className="rounded-xl border border-white/10 bg-white/5 p-6 text-center"
            >
              <div className="text-3xl">{tinhNang.icon}</div>
              <h3 className="mt-3 font-semibold text-white">
                {tinhNang.tieuDe}
              </h3>
              <p className="mt-1 text-sm text-gray-400">{tinhNang.moTa}</p>
            </div>
          ))}
        </div>
      </section>

      <ListMovie />
      <CinemaSystem />
    </div>
  );
}
