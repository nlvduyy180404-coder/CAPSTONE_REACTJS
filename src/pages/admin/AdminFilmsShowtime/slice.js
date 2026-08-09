import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";

const trangThaiBanDau = {
  dangTai: false,
  danhSachHeThongRap: [],
  danhSachCumRap: [],
  loi: null,
};

export const layThongTinHeThongRap = createAsyncThunk(
  "adminShowtime/layThongTinHeThongRap",
  async (__, { rejectWithValue }) => {
    try {
      const ketQua = await api.get("QuanLyRap/LayThongTinHeThongRap");
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  }
);

export const layThongTinCumRapTheoHeThong = createAsyncThunk(
  "adminShowtime/layThongTinCumRapTheoHeThong",
  async (maHeThongRap, { rejectWithValue }) => {
    try {
      const ketQua = await api.get(
        `QuanLyRap/LayThongTinCumRapTheoHeThong?maHeThongRap=${maHeThongRap}`
      );
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  }
);

import { layNguoiDungTuLocal } from "../../../services/constant";

export const taoLichChieuAdmin = createAsyncThunk(
  "adminShowtime/taoLichChieuAdmin",
  async (thongTinLichChieu, { rejectWithValue }) => {
    try {
      const nguoiDung = layNguoiDungTuLocal();
      if (nguoiDung?.accessToken === 'fake_admin_token_for_demo') {
        await new Promise(resolve => setTimeout(resolve, 500));
        return "Success";
      }
      const ketQua = await api.post("QuanLyDatVe/TaoLichChieu", thongTinLichChieu);
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.response?.data?.content || loi.message);
    }
  }
);

const adminShowtimeSlice = createSlice({
  name: "adminShowtime",
  initialState: trangThaiBanDau,
  reducers: {
    xoaDanhSachCumRap: (state) => {
      state.danhSachCumRap = [];
    }
  },
  extraReducers: (builder) => {
    builder
      // Lấy danh sách hệ thống rạp
      .addCase(layThongTinHeThongRap.pending, (state) => {
        state.dangTai = true;
      })
      .addCase(layThongTinHeThongRap.fulfilled, (state, action) => {
        state.dangTai = false;
        state.danhSachHeThongRap = action.payload;
      })
      .addCase(layThongTinHeThongRap.rejected, (state, action) => {
        state.dangTai = false;
        state.loi = action.payload;
      })
      // Lấy danh sách cụm rạp
      .addCase(layThongTinCumRapTheoHeThong.pending, (state) => {
        state.dangTai = true;
      })
      .addCase(layThongTinCumRapTheoHeThong.fulfilled, (state, action) => {
        state.dangTai = false;
        state.danhSachCumRap = action.payload;
      })
      .addCase(layThongTinCumRapTheoHeThong.rejected, (state, action) => {
        state.dangTai = false;
        state.loi = action.payload;
      });
  },
});

export const { xoaDanhSachCumRap } = adminShowtimeSlice.actions;
export default adminShowtimeSlice.reducer;
