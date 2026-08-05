import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";
import { MA_NHOM } from "../../../services/constant";

const trangThaiBanDau = {
  dangTai: false,
  thanhCong: false,
  loi: null,
};

export const dangKy = createAsyncThunk(
  "dangKy/dangKy",
  async ({ taiKhoan, matKhau, email, soDt, hoTen }, { rejectWithValue }) => {
    try {
      const ketQua = await api.post("QuanLyNguoiDung/DangKy", {
        taiKhoan,
        matKhau,
        email,
        soDt,
        hoTen,
        maNhom: MA_NHOM,
      });
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.response?.data?.content ?? loi.message);
    }
  },
);

const dangKySlice = createSlice({
  name: "dangKy",
  initialState: trangThaiBanDau,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(dangKy.pending, (state) => {
        state.dangTai = true;
        state.thanhCong = false;
        state.loi = null;
      })
      .addCase(dangKy.fulfilled, (state) => {
        state.dangTai = false;
        state.thanhCong = true;
        state.loi = null;
      })
      .addCase(dangKy.rejected, (state, action) => {
        state.dangTai = false;
        state.thanhCong = false;
        state.loi = action.payload;
      });
  },
});

export default dangKySlice.reducer;
