import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";
import {
  layNguoiDungTuLocal,
  luuNguoiDungVaoLocal,
  xoaNguoiDungKhoiLocal,
} from "../../../services/constant";

const trangThaiBanDau = {
  dangTai: false,
  nguoiDungHienTai: layNguoiDungTuLocal(),
  loi: null,
};

export const dangNhap = createAsyncThunk(
  "dangNhap/dangNhap",
  async ({ taiKhoan, matKhau }, { rejectWithValue }) => {
    try {
      const ketQua = await api.post("QuanLyNguoiDung/DangNhap", {
        taiKhoan,
        matKhau,
      });
      luuNguoiDungVaoLocal(ketQua.data.content);
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.response?.data?.content ?? loi.message);
    }
  },
);

const dangNhapSlice = createSlice({
  name: "dangNhap",
  initialState: trangThaiBanDau,
  reducers: {
    dangXuat: (state) => {
      state.nguoiDungHienTai = null;
      xoaNguoiDungKhoiLocal();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(dangNhap.pending, (state) => {
        state.dangTai = true;
        state.loi = null;
      })
      .addCase(dangNhap.fulfilled, (state, action) => {
        state.dangTai = false;
        state.nguoiDungHienTai = action.payload;
        state.loi = null;
      })
      .addCase(dangNhap.rejected, (state, action) => {
        state.dangTai = false;
        state.loi = action.payload;
      });
  },
});

export const { dangXuat } = dangNhapSlice.actions;
export default dangNhapSlice.reducer;
