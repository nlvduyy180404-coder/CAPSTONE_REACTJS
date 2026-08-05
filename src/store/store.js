import { configureStore } from "@reduxjs/toolkit";
import danhSachPhimReducer from "../pages/HomeTemplate/ListMovie/slice.js";
import danhSachHeThongRapReducer from "../pages/HomeTemplate/CinemaSystem/slice.js";
import chiTietPhimReducer from "../pages/HomeTemplate/DetailMovie/slice.js";
import dangNhapReducer from "../pages/HomeTemplate/Login/slice.js";
import dangKyReducer from "../pages/HomeTemplate/Register/slice.js";
import datVeReducer from "../pages/HomeTemplate/Booking/slice.js";

export const store = configureStore({
  reducer: {
    danhSachPhimReducer,
    danhSachHeThongRapReducer,
    chiTietPhimReducer,
    dangNhapReducer,
    dangKyReducer,
    datVeReducer,
  },
});
