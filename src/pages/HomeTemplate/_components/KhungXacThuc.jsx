const DANH_SACH_LOI_ICH = [
  "Đặt vé trực tuyến siêu tốc, nhận mã QR ngay lập tức.",
  "Công nghệ bảo mật tối tân, thanh toán tiện lợi.",
  "Quản lý lịch sử xem phim và nhận ưu đãi độc quyền.",
];

export default function KhungXacThuc({ tieuDe, moTa, children }) {
  return (
    <div className="min-h-screen w-full flex relative overflow-hidden bg-[#09090b]">
      {/* Cột trái - hình ảnh Cinematic, ẩn trên mobile */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-12">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop" 
            alt="Cinema Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/80 via-[#09090b]/40 to-[#09090b]"></div>
          <div className="absolute inset-0 bg-orange-900/20 mix-blend-overlay"></div>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <span className="inline-block rounded-md bg-orange-500/20 border border-orange-500/50 px-3 py-1 text-xs font-bold text-orange-400 backdrop-blur-md">
            TRẢI NGHIỆM ĐỈNH CAO
          </span>
          <h1 className="mt-6 text-5xl font-black text-white leading-tight uppercase tracking-wider text-glow">
            Thế giới<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Điện Ảnh</span><br />
            Trong tầm tay
          </h1>
          <ul className="mt-10 space-y-5">
            {DANH_SACH_LOI_ICH.map((loiIch, idx) => (
              <li key={idx} className="flex items-center gap-4 text-gray-300 font-medium">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.5)]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                </span>
                {loiIch}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Cột phải - Form (Mobile full width) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 lg:p-16 relative">
        {/* Subtle glow behind form */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-3/4 bg-orange-500/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        
        <div className="w-full max-w-md">
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-bl-full blur-2xl"></div>
            
            <h2 className="text-3xl font-black text-white tracking-wide relative z-10">{tieuDe}</h2>
            {moTa && <p className="mt-2 text-[15px] text-gray-400 relative z-10">{moTa}</p>}

            <div className="mt-8 relative z-10">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
