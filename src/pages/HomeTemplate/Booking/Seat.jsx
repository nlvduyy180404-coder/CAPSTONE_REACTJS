const KIEU_GHE = {
  trong:
    "border border-white/20 bg-white/5 text-gray-400 hover:border-orange-500 hover:text-white hover:bg-orange-500/20 hover:shadow-[0_0_10px_rgba(249,115,22,0.5)]",
  dangChon:
    "bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.8)] border-orange-300 transform scale-110 z-10 font-bold",
  daDat: 
    "bg-[#1a1a24] text-[#3f3f5a] border-[#1a1a24] cursor-not-allowed relative overflow-hidden before:absolute before:inset-0 before:bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxsaW5lIHgxPSIwIiB5MT0iMCIgeDI9IjEwMCUiIHkyPSIxMDAlIiBzdHJva2U9IiMzZjNmNWEiIHN0cm9rZS13aWR0aD0iMS41Ii8+PGxpbmUgeDE9IjEwMCUiIHkxPSIwIiB4Mj0iMCIgeTI9IjEwMCUiIHN0cm9rZT0iIzNmM2Y1YSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz48L3N2Zz4=')] before:bg-no-repeat before:bg-center before:opacity-30",
};

export default function Seat({ soGhe, trangThai = "trong", onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={trangThai === "daDat"}
      aria-label={`Ghế ${soGhe}`}
      aria-pressed={trangThai === "dangChon"}
      className={`flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-t-lg rounded-b-sm text-[10px] sm:text-[11px] transition-all duration-300 ${KIEU_GHE[trangThai]} shadow-md`}
    >
      <span className={trangThai === "daDat" ? "opacity-0" : "opacity-100"}>{soGhe}</span>
    </button>
  );
}
