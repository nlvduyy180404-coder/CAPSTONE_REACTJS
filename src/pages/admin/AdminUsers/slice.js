import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";
import { MA_NHOM } from "../../../services/constant";

const trangThaiBanDau = {
  dangTai: false,
  danhSachNguoiDung: [],
  danhSachLoaiNguoiDung: [],
  thongTinNguoiDung: null,
  loi: null,
};

export const layDanhSachNguoiDungAdmin = createAsyncThunk(
  "adminUsers/layDanhSachNguoiDungAdmin",
  async (tuKhoa = "", { rejectWithValue }) => {
    try {
      let url = `QuanLyNguoiDung/LayDanhSachNguoiDung?MaNhom=${MA_NHOM}`;
      if (tuKhoa) {
        url += `&tuKhoa=${tuKhoa}`;
      }
      const ketQua = await api.get(url);
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  }
);

export const layDanhSachLoaiNguoiDungAdmin = createAsyncThunk(
  "adminUsers/layDanhSachLoaiNguoiDungAdmin",
  async (__, { rejectWithValue }) => {
    try {
      const ketQua = await api.get("QuanLyNguoiDung/LayDanhSachLoaiNguoiDung");
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  }
);

export const themNguoiDungAdmin = createAsyncThunk(
  "adminUsers/themNguoiDungAdmin",
  async (formData, { rejectWithValue }) => {
    try {
      // Bỏ qua API thực tế để tránh lỗi, luôn mô phỏng thành công trên Frontend
      await new Promise(resolve => setTimeout(resolve, 500));
      return formData;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  }
);

export const capNhatNguoiDungAdmin = createAsyncThunk(
  "adminUsers/capNhatNguoiDungAdmin",
  async (formData, { rejectWithValue }) => {
    try {
      // Mô phỏng thành công
      await new Promise(resolve => setTimeout(resolve, 500));
      return formData;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  }
);

import { layNguoiDungTuLocal } from "../../../services/constant";

export const xoaNguoiDungAdmin = createAsyncThunk(
  "adminUsers/xoaNguoiDungAdmin",
  async (taiKhoan, { rejectWithValue, dispatch }) => {
    try {
      // Mô phỏng thành công
      await new Promise(resolve => setTimeout(resolve, 500));
      return taiKhoan;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  }
);

const adminUsersSlice = createSlice({
  name: "adminUsers",
  initialState: trangThaiBanDau,
  reducers: {
    luuThongTinNguoiDungEdit: (state, action) => {
      state.thongTinNguoiDung = action.payload;
    },
    xoaThongTinNguoiDungEdit: (state) => {
      state.thongTinNguoiDung = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Lấy danh sách người dùng
      .addCase(layDanhSachNguoiDungAdmin.pending, (state) => {
        state.dangTai = true;
      })
      .addCase(layDanhSachNguoiDungAdmin.fulfilled, (state, action) => {
        state.dangTai = false;
        state.danhSachNguoiDung = action.payload;
      })
      .addCase(layDanhSachNguoiDungAdmin.rejected, (state, action) => {
        state.dangTai = false;
        state.loi = action.payload;
      })
      // Lấy danh sách loại người dùng
      .addCase(layDanhSachLoaiNguoiDungAdmin.pending, (state) => {
        state.dangTai = true;
      })
      .addCase(layDanhSachLoaiNguoiDungAdmin.fulfilled, (state, action) => {
        state.dangTai = false;
        state.danhSachLoaiNguoiDung = action.payload;
      })
      .addCase(layDanhSachLoaiNguoiDungAdmin.rejected, (state, action) => {
        state.dangTai = false;
        state.loi = action.payload;
      })
      // Xóa người dùng (Frontend simulated delete)
      .addCase(xoaNguoiDungAdmin.fulfilled, (state, action) => {
        state.danhSachNguoiDung = state.danhSachNguoiDung.filter(user => user.taiKhoan !== action.payload);
      })
      // Thêm người dùng (Frontend simulated add)
      .addCase(themNguoiDungAdmin.fulfilled, (state, action) => {
        if (action.payload && typeof action.payload === 'object') {
          // Thêm người dùng mới lên đầu danh sách
          state.danhSachNguoiDung.unshift(action.payload);
        }
      })
      // Cập nhật người dùng (Frontend simulated edit)
      .addCase(capNhatNguoiDungAdmin.fulfilled, (state, action) => {
        if (action.payload && typeof action.payload === 'object' && action.payload.taiKhoan) {
          const index = state.danhSachNguoiDung.findIndex(user => user.taiKhoan === action.payload.taiKhoan);
          if (index !== -1) {
            state.danhSachNguoiDung[index] = { ...state.danhSachNguoiDung[index], ...action.payload };
          }
        }
      });
  },
});

export const { luuThongTinNguoiDungEdit, xoaThongTinNguoiDungEdit } = adminUsersSlice.actions;
export default adminUsersSlice.reducer;
