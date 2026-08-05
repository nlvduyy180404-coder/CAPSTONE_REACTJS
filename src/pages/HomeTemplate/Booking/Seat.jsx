const KIEU_GHE = {
  trong:
    "border border-white/20 text-gray-300 hover:border-purple-500 hover:text-white",
  dangChon:
    "bg-gradient-to-r from-purple-600 to-blue-600 text-white border border-transparent",
  daDat: "bg-white/5 text-gray-600 border border-white/5 cursor-not-allowed",
};

export default function Seat({ soGhe, trangThai = "trong", onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={trangThai === "daDat"}
      aria-label={`Ghế ${soGhe}`}
      aria-pressed={trangThai === "dangChon"}
      className={`flex h-8 w-8 items-center justify-center rounded-md text-[11px] font-medium transition-colors sm:h-9 sm:w-9 sm:text-xs ${KIEU_GHE[trangThai]}`}
    >
      {soGhe}
    </button>
  );
}
