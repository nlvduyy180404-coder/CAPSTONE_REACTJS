import {
  DUONG_DAN_GOC,
  TOKEN_CYBERSOFT,
  MA_NHOM,
  layNguoiDungTuLocal,
} from "./constant";
import axios from "axios";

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

export default api;
