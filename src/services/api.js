import {
  DUONG_DAN_GOC,
  TOKEN_CYBERSOFT,
  MA_NHOM,
  layNguoiDungTuLocal,
} from "./constant";
import axios from "axios";
import { overrideMovieData } from "./mockData";

const api = axios.create({
  baseURL: DUONG_DAN_GOC,
  headers: {
    TokenCybersoft: TOKEN_CYBERSOFT,
    MaNhom: MA_NHOM,
  },
});

api.interceptors.request.use(
  (config) => {
    const nguoiDung = layNguoiDungTuLocal();
    if (nguoiDung?.accessToken) {
      config.headers.Authorization = `Bearer ${nguoiDung.accessToken}`;
    } else {
      delete config.headers.Authorization;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Intercept responses to inject beautiful mock data for movies
api.interceptors.response.use(
  (response) => {
    const url = response.config.url || "";
    
    // Nếu là API lấy danh sách phim
    if (url.includes("QuanLyPhim/LayDanhSachPhim")) {
      // Trường hợp trả về mảng (LayDanhSachPhim)
      if (response.data && Array.isArray(response.data.content)) {
        response.data.content = response.data.content.map((movie) => {
          const pseudoIndex = movie.maPhim || 0;
          return overrideMovieData(movie, pseudoIndex);
        });
      } 
      // Trường hợp trả về object có phân trang (LayDanhSachPhimPhanTrang)
      else if (response.data && response.data.content && Array.isArray(response.data.content.items)) {
        response.data.content.items = response.data.content.items.map((movie) => {
          const pseudoIndex = movie.maPhim || 0;
          return overrideMovieData(movie, pseudoIndex);
        });
      }
    }
    
    // Nếu là API lấy chi tiết phim (dùng trong Admin Edit)
    if (url.includes("QuanLyPhim/LayThongTinPhim")) {
      if (response.data && response.data.content) {
        const pseudoIndex = response.data.content.maPhim || 0;
        response.data.content = overrideMovieData(response.data.content, pseudoIndex);
      }
    }

    // Nếu là API lấy chi tiết lịch chiếu phim (dùng ở Customer Detail)
    if (url.includes("QuanLyRap/LayThongTinLichChieuPhim")) {
      if (response.data && response.data.content) {
        const pseudoIndex = response.data.content.maPhim || 0;
        const modifiedMovie = overrideMovieData(response.data.content, pseudoIndex);
        
        // Preserve the heThongRapChieu from the original detail response
        modifiedMovie.heThongRapChieu = response.data.content.heThongRapChieu;
        
        response.data.content = modifiedMovie;
      }
    }

    // Nếu là API lấy danh sách phòng vé (dùng ở trang Đặt vé)
    if (url.includes("QuanLyDatVe/LayDanhSachPhongVe")) {
      if (response.data && response.data.content && response.data.content.thongTinPhim) {
        // We use the same pseudoIndex logic to get the same mocked movie
        const thongTinPhim = response.data.content.thongTinPhim;
        const pseudoIndex = thongTinPhim.maPhim || 0;
        const modifiedMovie = overrideMovieData(thongTinPhim, pseudoIndex);
        
        // Cập nhật lại thông tin phim nhưng giữ nguyên các trường đặc thù của phòng vé
        response.data.content.thongTinPhim = {
          ...thongTinPhim,
          ...modifiedMovie,
          tenCumRap: thongTinPhim.tenCumRap,
          tenRap: thongTinPhim.tenRap,
          diaChi: thongTinPhim.diaChi,
          gioChieu: thongTinPhim.gioChieu,
          ngayChieu: thongTinPhim.ngayChieu,
        };
      }
    }

    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
