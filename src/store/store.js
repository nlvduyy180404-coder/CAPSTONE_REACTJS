import { configureStore } from "@reduxjs/toolkit";
import danhSachPhimReducer from "../pages/HomeTemplate/ListMovie/slice.js";
import danhSachHeThongRapReducer from "../pages/HomeTemplate/CinemaSystem/slice.js";
import chiTietPhimReducer from "../pages/HomeTemplate/DetailMovie/slice.js";
import dangNhapReducer from "../pages/HomeTemplate/Login/slice.js";
import dangKyReducer from "../pages/HomeTemplate/Register/slice.js";
import datVeReducer from "../pages/HomeTemplate/Booking/slice.js";
import adminFilmsReducer from "../pages/admin/AdminFilms/slice.js";
import adminShowtimeReducer from "../pages/admin/AdminFilmsShowtime/slice.js";
import adminUsersReducer from "../pages/admin/AdminUsers/slice.js";
import profileReducer from "../pages/HomeTemplate/Profile/slice.js";

export const store = configureStore({
  reducer: {
    danhSachPhimReducer,
    danhSachHeThongRapReducer,
    chiTietPhimReducer,
    dangNhapReducer,
    dangKyReducer,
    datVeReducer,
    adminFilmsReducer,
    adminShowtimeReducer,
    adminUsersReducer,
    profileReducer,
  },
});
