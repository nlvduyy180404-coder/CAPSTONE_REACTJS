import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";
import { MA_NHOM } from "../../../services/constant";
import { create } from "axios";

const trangThaiBanDau = {
  dangTai: false,
  danhSachPhim: null,
  loi: null,
};

export const layDanhSachPhim = createAsyncThunk(
  "danhSachPhim/layDanhSachPhim",
  async (__, { rejectWithValue }) => {
    try {
      const ketQua = await api.get(
        `QuanLyPhim/LayDanhSachPhim?maNhom=${MA_NHOM}`,
      );
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  },
);

const danhSachPhimSlice = createSlice({
  name: "listMovie",
  initialState: trangThaiBanDau,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(layDanhSachPhim.pending, (state) => {
        state.dangTai = true;
        state.danhSachPhim = null;
        state.loi = null;
      })
      .addCase(layDanhSachPhim.fulfilled, (state, action) => {
        state.dangTai = false;
        state.danhSachPhim = action.payload;
        state.loi = null;
      })
      .addCase(layDanhSachPhim.rejected, (state, action) => {
        state.dangTai = false;
        state.danhSachPhim = null;
        state.loi = action.error.message;
      });
  },
});

export default danhSachPhimSlice.reducer;
