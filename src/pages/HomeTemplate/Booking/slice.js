import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";

const trangThaiBanDau = {
  dangTai: false,
  thongTinPhongVe: null,
  loi: null,
  dangDat: false,
  loiDat: null,
  datVeThanhCong: false,
};

export const layDanhSachPhongVe = createAsyncThunk(
  "datVe/layDanhSachPhongVe",
  async (maLichChieu, { rejectWithValue }) => {
    try {
      const ketQua = await api.get("QuanLyDatVe/LayDanhSachPhongVe", {
        params: { MaLichChieu: maLichChieu },
      });
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.response?.data?.content ?? loi.message);
    }
  },
);

export const datVe = createAsyncThunk(
  "datVe/datVe",
  async ({ maLichChieu, danhSachVe }, { rejectWithValue }) => {
    try {
      await api.post("QuanLyDatVe/DatVe", { maLichChieu, danhSachVe });
      return true;
    } catch (loi) {
      return rejectWithValue(loi.response?.data?.content ?? loi.message);
    }
  },
);

const datVeSlice = createSlice({
  name: "datVe",
  initialState: trangThaiBanDau,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(layDanhSachPhongVe.pending, (state) => {
        state.dangTai = true;
        state.thongTinPhongVe = null;
        state.loi = null;
      })
      .addCase(layDanhSachPhongVe.fulfilled, (state, action) => {
        state.dangTai = false;
        state.thongTinPhongVe = action.payload;
        state.loi = null;
      })
      .addCase(layDanhSachPhongVe.rejected, (state, action) => {
        state.dangTai = false;
        state.thongTinPhongVe = null;
        state.loi = action.payload;
      })
      .addCase(datVe.pending, (state) => {
        state.dangDat = true;
        state.loiDat = null;
        state.datVeThanhCong = false;
      })
      .addCase(datVe.fulfilled, (state) => {
        state.dangDat = false;
        state.datVeThanhCong = true;
      })
      .addCase(datVe.rejected, (state, action) => {
        state.dangDat = false;
        state.loiDat = action.payload;
      });
  },
});

export default datVeSlice.reducer;
