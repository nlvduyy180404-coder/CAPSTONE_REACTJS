import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useParams } from "react-router-dom";
import SeatMap from "./SeatMap";
import BookingSummary from "./BookingSummary";
import { layDanhSachPhongVe, datVe } from "./slice";

export default function Booking() {
  const { maLichChieu } = useParams();
  const dispatch = useDispatch();
  const { dangTai, thongTinPhongVe, loi, dangDat, loiDat, datVeThanhCong } =
    useSelector((state) => state.datVeReducer);

  const [danhSachGheDaChon, setDanhSachGheDaChon] = useState([]);

  useEffect(() => {
    dispatch(layDanhSachPhongVe(maLichChieu));
  }, [dispatch, maLichChieu]);

  const xuLyChonGhe = (ghe) => {
    if (ghe.daDat) return;
    setDanhSachGheDaChon((truoc) =>
      truoc.some((g) => g.maGhe === ghe.maGhe)
        ? truoc.filter((g) => g.maGhe !== ghe.maGhe)
        : [...truoc, ghe],
    );
  };

  const xuLyBoChonGhe = () => setDanhSachGheDaChon([]);

  const xuLyDatVe = () => {
    dispatch(
      datVe({
        maLichChieu: Number(maLichChieu),
        danhSachVe: danhSachGheDaChon.map((ghe) => ({
          maGhe: ghe.maGhe,
          giaVe: ghe.giaVe,
        })),
      }),
    );
  };

  return (
    <div className="mx-auto w-full max-w-screen-xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <NavLink
        to="/list-movie"
        className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white"
      >
        ← Quay lại danh sách phim
      </NavLink>

      <h1 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
        Chọn ghế
      </h1>

      {dangTai && (
        <p className="mt-6 text-center text-gray-400">
          Đang tải sơ đồ ghế...
        </p>
      )}

      {loi && !dangTai && (
        <p role="alert" className="mt-6 text-center text-sm text-red-400">
          Không tải được sơ đồ ghế. {loi}
        </p>
      )}

      {thongTinPhongVe && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
          <SeatMap
            danhSachGhe={thongTinPhongVe.danhSachGhe}
            danhSachGheDaChon={danhSachGheDaChon}
            onChonGhe={xuLyChonGhe}
          />
          <BookingSummary
            thongTinPhim={thongTinPhongVe.thongTinPhim}
            danhSachGheDaChon={danhSachGheDaChon}
            dangDat={dangDat}
            loiDat={loiDat}
            datVeThanhCong={datVeThanhCong}
            onDatVe={xuLyDatVe}
            onBoChonGhe={xuLyBoChonGhe}
          />
        </div>
      )}
    </div>
  );
}
