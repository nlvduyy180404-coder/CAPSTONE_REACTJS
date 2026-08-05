import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";
import { MA_NHOM } from "../../../services/constant";
import { create } from "axios";

const trangThaiBanDau = {
  dangTai: false,
  chiTietPhim: null,
  loi: null,
};

export const layChiTietPhim = createAsyncThunk(
  "chiTietPhim/layChiTietPhim",
  async (maPhim, { rejectWithValue }) => {
    try {
      const ketQua = await api.get("QuanLyRap/LayThongTinLichChieuPhim", {
        params: { MaPhim: maPhim },
      });
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  },
);

const chiTietPhimSlice = createSlice({
  name: "chiTietPhim",
  initialState: trangThaiBanDau,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(layChiTietPhim.pending, (state) => {
        state.dangTai = true;
        state.chiTietPhim = null;
        state.loi = null;
      })
      .addCase(layChiTietPhim.fulfilled, (state, action) => {
        state.dangTai = false;
        state.chiTietPhim = action.payload;
        state.loi = null;
      })
      .addCase(layChiTietPhim.rejected, (state, action) => {
        state.dangTai = false;
        state.chiTietPhim = null;
        state.loi = action.error.message;
      });
  },
});

export default chiTietPhimSlice.reducer;
