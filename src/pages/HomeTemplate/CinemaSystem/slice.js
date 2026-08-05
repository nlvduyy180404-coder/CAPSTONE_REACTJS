import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";

const trangThaiBanDau = {
  dangTai: false,
  danhSachHeThongRap: null,
  loi: null,
};

export const layHeThongRap = createAsyncThunk(
  "heThongRap/layHeThongRap",
  async (__, { rejectWithValue }) => {
    try {
      const ketQua = await api.get("QuanLyRap/LayThongTinHeThongRap");
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.message);
    }
  },
);

const heThongRapSlice = createSlice({
  name: "heThongRap",
  initialState: trangThaiBanDau,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(layHeThongRap.pending, (state) => {
        state.dangTai = true;
        state.danhSachHeThongRap = null;
        state.loi = null;
      })
      .addCase(layHeThongRap.fulfilled, (state, action) => {
        state.dangTai = false;
        state.danhSachHeThongRap = action.payload;
        state.loi = null;
      })
      .addCase(layHeThongRap.rejected, (state, action) => {
        state.dangTai = false;
        state.danhSachHeThongRap = null;
        state.loi = action.error.message;
      });
  },
});

export default heThongRapSlice.reducer;
