import Movie from "./Movie";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect, useMemo, useRef } from "react";
import { layDanhSachPhim } from "./slice";
import PhanTrang from "../../../components/Pagination/PhanTrang";

const DANH_SACH_TAB = [
  { khoa: "tatCa", nhan: "Tất cả" },
  { khoa: "dangChieu", nhan: "Đang chiếu" },
  { khoa: "sapChieu", nhan: "Sắp chiếu" },
];

function KhungChoPhim() {
  return (
    <div className="animate-pulse kinh-mo rounded-base overflow-hidden">
      <div className="aspect-[2/3] bg-neutral-secondary-medium" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-neutral-secondary-medium rounded-sm w-3/4" />
        <div className="h-3 bg-neutral-secondary-medium rounded-sm w-1/3" />
      </div>
    </div>
  );
}

export default function ListMovie() {
  const dispatch = useDispatch();

  const [khoa, setKhoa] = useState("tatCa");
  const thayKhoa = (khoa) => {
    setKhoa(khoa);
  };

  const [timKiem, setTimKiem] = useState("");
  const thayTimKiem = (event) => {
    setTimKiem(event.target.value);
  };

  const { danhSachPhim, dangTai, loi } = useSelector(
    (state) => state.danhSachPhimReducer,
  );

  useEffect(() => {
    if (!danhSachPhim && !dangTai && !loi) {
      dispatch(layDanhSachPhim());
    }
  }, [dispatch, danhSachPhim, dangTai, loi]);

  const [trangDaChon, datTrangDaChon] = useState(1);

  const danhSachSauLoc = useMemo(() => {
    if (!danhSachPhim) {
      return [];
    }

    const danhSachLoc = danhSachPhim.filter((phim) => {
      datTrangDaChon(1);
      return phim.tenPhim.toLowerCase().includes(timKiem.toLowerCase());
    });

    if (khoa === "tatCa") {
      return danhSachLoc;
    }
    if (khoa === "dangChieu") {
      datTrangDaChon(1);
      return danhSachLoc.filter((phim) => phim.dangChieu);
    }
    if (khoa === "sapChieu") {
      datTrangDaChon(1);
      return danhSachLoc.filter((phim) => phim.sapChieu);
    }

    return danhSachLoc;
  }, [danhSachPhim, khoa, timKiem]);

  const lopTab = (tabKhoa) =>
    `rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
      tabKhoa === khoa
        ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg"
        : "text-gray-300 hover:bg-white/10 hover:text-white"
    }`;
  const SO_PHIM_MOI_TRANG = 10;
  const tongSoTrang = Math.ceil(danhSachSauLoc.length / SO_PHIM_MOI_TRANG);
  const trangHienTai = Math.min(trangDaChon, tongSoTrang) || 1;
  const danhSachTrangHienTai = useMemo(
    () =>
      danhSachSauLoc.slice(
        (trangHienTai - 1) * SO_PHIM_MOI_TRANG,
        trangHienTai * SO_PHIM_MOI_TRANG,
      ),
    [trangHienTai, danhSachSauLoc],
  );
  const vungDanhSach = useRef(null);
  const xuLyDoiTrang = (trangMoi) => {
    datTrangDaChon(trangMoi);
    vungDanhSach.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };
  return (
    <div ref={vungDanhSach} className="flex-1 bg-[#0b0b1a]">
      <div className="mx-auto w-full max-w-screen-xl px-4 pb-16 pt-10 sm:px-6 sm:pt-12 lg:px-8">
        {/* Tiêu đề */}
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
            Danh sách phim
          </h1>
          <p className="mt-2 text-sm text-gray-400 sm:text-base">
            Chọn phim bạn muốn xem và đặt vé ngay.
          </p>
        </div>

        {/* Tabs + tìm kiếm */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex w-fit flex-wrap gap-1.5 rounded-xl bg-white/5 p-1.5">
            {DANH_SACH_TAB.map((tab) => (
              <button
                key={tab.khoa}
                type="button"
                className={lopTab(tab.khoa)}
                onClick={() => {
                  thayKhoa(tab.khoa);
                }}
              >
                {tab.nhan}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
              />
            </svg>
            <input
              type="text"
              value={timKiem}
              onChange={thayTimKiem}
              placeholder="Tìm phim theo tên..."
              className="w-full rounded-lg border border-white/10 bg-white/5 py-2.5 pl-9 pr-3 text-sm text-white placeholder-gray-500 outline-none focus:border-purple-500"
            />
          </div>
        </div>
        {loi && !dangTai && (
          <div
            role="alert"
            className="bg-danger-soft border border-danger-subtle text-fg-danger-strong text-sm rounded-base p-4 text-center mb-8"
          >
            <p className="mb-3">Không tải được danh sách phim. {loi}</p>

            <button
              type="button"
              onClick={() => dispatch(layDanhSachPhim())}
              className="nut-chinh text-sm px-4 py-2"
            >
              Thử lại
            </button>
          </div>
        )}
        {dangTai && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {KhungChoPhim()}
          </div>
        )}
        {/* Số lượng kết quả */}
        {!dangTai && !loi && (
          <div>
            {danhSachSauLoc.length > 0 ? (
              <>
                <p className="mt-6 text-sm text-gray-400">
                  Hiển thị{" "}
                  <span className="font-semibold text-white">
                    {Math.min(
                      SO_PHIM_MOI_TRANG * (trangHienTai - 1) + 1,
                      danhSachSauLoc.length,
                    )}
                    –
                    {Math.min(
                      SO_PHIM_MOI_TRANG * trangHienTai,
                      danhSachSauLoc.length,
                    )}
                  </span>{" "}
                  trong tổng số{" "}
                  <span className="font-semibold text-white">
                    {danhSachSauLoc.length}
                  </span>{" "}
                  phim
                </p>
                {/* Lưới danh sách phim */}
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-6">
                  {danhSachTrangHienTai.map((phim) => (
                    <Movie key={phim.maPhim} phim={phim} />
                  ))}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-24 h-24 mb-6 rounded-full bg-white/5 flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Chưa có phim nào</h3>
                <p className="text-gray-400 max-w-md mx-auto">
                  Hiện tại không có bộ phim nào thuộc danh mục này hoặc phù hợp với từ khóa tìm kiếm của bạn. Vui lòng thử lại sau!
                </p>
              </div>
            )}
          </div>
        )}

        {/* Phân trang */}
        {!dangTai && !loi && danhSachSauLoc.length > 0 && (
          <div className="mt-8 flex justify-center">
            <PhanTrang
              danhSachSauLoc={danhSachSauLoc}
              danhSachTrangHienTai={danhSachTrangHienTai}
              xuLyDoiTrang={xuLyDoiTrang}
              tongSoTrang={tongSoTrang}
              SO_PHIM_MOI_TRANG={SO_PHIM_MOI_TRANG}
              trangHienTai={trangHienTai}
            />
          </div>
        )}
      </div>
    </div>
  );
}
