import Banner from "../_components/Banner";
import ListMovie from "../ListMovie/ListMovie";
import CinemaSystem from "../CinemaSystem/CinemaSystem";
import { Link } from "react-router-dom";

const DANH_SACH_TINH_NANG = [
  {
    icon: (
      <svg className="w-8 h-8 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
      </svg>
    ),
    tieuDe: "Đa dạng phim",
    moTa: "Cập nhật liên tục siêu phẩm chiếu rạp từ mọi thể loại, đón đầu mọi xu hướng.",
    targetId: "danh-sach-phim"
  },
  {
    icon: (
      <svg className="w-8 h-8 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    tieuDe: "Chọn ghế tự do",
    moTa: "Sơ đồ rạp chiếu 3D trực quan. Giữ ngay vị trí VIP đẹp nhất cho riêng bạn.",
    targetId: "he-thong-rap"
  },
  {
    icon: (
      <svg className="w-8 h-8 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    tieuDe: "Đặt vé chớp nhoáng",
    moTa: "Thanh toán siêu tốc 1 chạm, nhận vé QR code ngay lập tức không cần xếp hàng.",
    targetId: "danh-sach-phim"
  },
];

export default function Home() {
  return (
    <div className="bg-[#09090b] relative overflow-hidden">
      <Banner />

      <section className="mx-auto w-full max-w-screen-xl px-4 py-20 sm:px-6 lg:px-8 relative z-20 -mt-16 sm:-mt-24">
        {/* Background glow for the whole section */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-64 bg-orange-600/10 blur-[150px] -z-10 rounded-full pointer-events-none"></div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 relative">
          {DANH_SACH_TINH_NANG.map((tinhNang, index) => (
            <button
              type="button"
              key={tinhNang.tieuDe}
              onClick={() => document.getElementById(tinhNang.targetId)?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative rounded-3xl p-px overflow-hidden transition-all duration-500 hover:-translate-y-3 cursor-pointer text-left w-full focus:outline-none"
            >
              {/* Ánh sáng chạy quanh viền khi hover (Aurora border) */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 via-amber-400/0 to-purple-600/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:from-orange-500/50 group-hover:via-amber-400/30 group-hover:to-transparent rounded-3xl -z-10 blur-[2px]"></div>
              
              <div className="relative h-full glass-panel bg-[#09090b]/80 p-8 sm:p-10 rounded-3xl text-center border border-white/5 shadow-2xl backdrop-blur-xl group-hover:bg-[#0f0a05]/90 transition-all duration-500 overflow-hidden">
                
                {/* Glow chìm phía sau icon */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-bl-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:bg-orange-500/20 group-hover:blur-3xl transition-all duration-500"></div>

                <div className="relative mx-auto w-20 h-20 mb-8 rounded-2xl bg-gradient-to-br from-orange-500/10 to-transparent flex items-center justify-center border border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.1)] group-hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] group-hover:border-orange-500/40 transition-all duration-500 group-hover:scale-110">
                  <div className="absolute inset-0 bg-orange-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {tinhNang.icon}
                </div>
                
                <h3 className="mt-2 text-[22px] font-black text-white tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-400 group-hover:to-amber-300 transition-all duration-300">
                  {tinhNang.tieuDe}
                </h3>
                
                <p className="mt-4 text-[15px] text-gray-400 leading-relaxed font-medium group-hover:text-gray-300 transition-colors">
                  {tinhNang.moTa}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <div id="danh-sach-phim">
        <ListMovie />
      </div>
      <div id="he-thong-rap">
        <CinemaSystem />
      </div>
    </div>
  );
}
