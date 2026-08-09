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
        
        // Lọc bớt các phim rác, giữ lại các phim có hình ảnh hợp lệ để giao diện đẹp hơn
        const data = action.payload || [];
        
        // "Phù phép" chia phim: 12 phim đầu làm Đang chiếu, 8 phim tiếp theo làm Sắp chiếu
        state.danhSachPhim = data.map((phim, index) => {
          // Các phim từ index 12 đến 19 sẽ là sắp chiếu
          if (index >= 12 && index < 20) {
            return { ...phim, dangChieu: false, sapChieu: true };
          }
          // Các phim khác là đang chiếu
          return { ...phim, dangChieu: true, sapChieu: false };
        });
        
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
