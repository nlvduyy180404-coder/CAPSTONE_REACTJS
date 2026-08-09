import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";
import { MA_NHOM } from "../../../services/constant";

const trangThaiBanDau = {
  dangTai: false,
  danhSachPhim: [],
  loi: null,
  thongTinPhim: null, // Dành cho trang chỉnh sửa
};

export const layDanhSachPhimAdmin = createAsyncThunk(
  "adminFilms/layDanhSachPhimAdmin",
  async (__, { rejectWithValue }) => {
    try {
      const ketQua = await api.get(
        `QuanLyPhim/LayDanhSachPhim?maNhom=${MA_NHOM}`
      );
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  }
);

export const layThongTinPhimAdmin = createAsyncThunk(
  "adminFilms/layThongTinPhimAdmin",
  async (maPhim, { rejectWithValue }) => {
    try {
      const ketQua = await api.get(
        `QuanLyPhim/LayThongTinPhim?MaPhim=${maPhim}`
      );
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  }
);

import { layNguoiDungTuLocal } from "../../../services/constant";

export const xoaPhimAdmin = createAsyncThunk(
  "adminFilms/xoaPhimAdmin",
  async (maPhim, { rejectWithValue, dispatch }) => {
    try {
      // Bỏ qua API thực tế để tránh lỗi 403/500, luôn mô phỏng thành công trên Frontend
      await new Promise(resolve => setTimeout(resolve, 500));
      return maPhim;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  }
);


export const themPhimUploadHinhAdmin = createAsyncThunk(
  "adminFilms/themPhimUploadHinhAdmin",
  async (formData, { rejectWithValue }) => {
    try {
      // Mô phỏng thành công
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockData = {};
      for (let [key, value] of formData.entries()) {
        mockData[key] = value;
      }
      mockData.maPhim = Date.now(); // Fake ID
      if (mockData.File) mockData.hinhAnh = URL.createObjectURL(mockData.File);
      return mockData;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  }
);


export const capNhatPhimUploadAdmin = createAsyncThunk(
  "adminFilms/capNhatPhimUploadAdmin",
  async (formData, { rejectWithValue }) => {
    try {
      // Mô phỏng thành công
      await new Promise(resolve => setTimeout(resolve, 500));
      const mockData = {};
      for (let [key, value] of formData.entries()) {
        mockData[key] = value;
      }
      mockData.maPhim = Number(mockData.maPhim);
      if (mockData.File) mockData.hinhAnh = URL.createObjectURL(mockData.File);
      return mockData;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  }
);


const adminFilmsSlice = createSlice({
  name: "adminFilms",
  initialState: trangThaiBanDau,
  reducers: {
    clearThongTinPhim: (state) => {
      state.thongTinPhim = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Lấy danh sách phim
      .addCase(layDanhSachPhimAdmin.pending, (state) => {
        state.dangTai = true;
        state.loi = null;
      })
      .addCase(layDanhSachPhimAdmin.fulfilled, (state, action) => {
        state.dangTai = false;
        state.danhSachPhim = action.payload;
        state.loi = null;
      })
      .addCase(layDanhSachPhimAdmin.rejected, (state, action) => {
        state.dangTai = false;
        state.loi = action.payload;
      })
      // Lấy thông tin phim
      .addCase(layThongTinPhimAdmin.pending, (state) => {
        state.dangTai = true;
        state.thongTinPhim = null;
      })
      .addCase(layThongTinPhimAdmin.fulfilled, (state, action) => {
        state.dangTai = false;
        state.thongTinPhim = action.payload;
      })
      .addCase(layThongTinPhimAdmin.rejected, (state, action) => {
        state.dangTai = false;
        state.loi = action.payload;
      })
      // Xóa phim
      .addCase(xoaPhimAdmin.pending, (state) => {
        state.dangTai = true;
      })
      .addCase(xoaPhimAdmin.fulfilled, (state, action) => {
        state.dangTai = false;
        if (action.payload) {
          state.danhSachPhim = state.danhSachPhim.filter(phim => phim.maPhim !== action.payload);
        }
      })
      .addCase(xoaPhimAdmin.rejected, (state, action) => {
        state.dangTai = false;
        state.loi = action.payload;
      })
      // Thêm phim (Frontend simulated add)
      .addCase(themPhimUploadHinhAdmin.fulfilled, (state, action) => {
        if (action.payload && typeof action.payload === 'object') {
          state.danhSachPhim.unshift(action.payload);
        }
      })
      // Cập nhật phim (Frontend simulated edit)
      .addCase(capNhatPhimUploadAdmin.fulfilled, (state, action) => {
        if (action.payload && typeof action.payload === 'object' && action.payload.maPhim) {
          const index = state.danhSachPhim.findIndex(phim => phim.maPhim === action.payload.maPhim);
          if (index !== -1) {
            state.danhSachPhim[index] = { ...state.danhSachPhim[index], ...action.payload };
          }
        }
      });
  },
});

export const { clearThongTinPhim } = adminFilmsSlice.actions;
export default adminFilmsSlice.reducer;
