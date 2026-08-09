import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";

const trangThaiBanDau = {
  dangTai: false,
  thongTinTaiKhoan: null, // Bao gồm cả thông tin cá nhân và thongTinDatVe (lịch sử đặt vé)
  loi: null,
};

// Theo tài liệu Swagger của Cybersoft, API ThongTinTaiKhoan sử dụng phương thức POST
export const layThongTinTaiKhoan = createAsyncThunk(
  "profile/layThongTinTaiKhoan",
  async (__, { rejectWithValue }) => {
    try {
      const ketQua = await api.post("QuanLyNguoiDung/ThongTinTaiKhoan");
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.response?.data?.content || loi.message);
    }
  }
);

// Cập nhật thông tin tài khoản (người dùng tự cập nhật thường dùng PUT trong 1 số phiên bản API, hoặc POST)
// Chúng ta sẽ dùng PUT theo như ảnh màn hình mô tả
export const capNhatThongTinCaNhan = createAsyncThunk(
  "profile/capNhatThongTinCaNhan",
  async (thongTin, { rejectWithValue, dispatch }) => {
    try {
      const ketQua = await api.put("QuanLyNguoiDung/CapNhatThongTinNguoiDung", thongTin);
      // Tải lại thông tin sau khi cập nhật thành công
      dispatch(layThongTinTaiKhoan());
      return ketQua.data.content;
    } catch (loi) {
      return rejectWithValue(loi.response?.data?.content || loi.message);
    }
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState: trangThaiBanDau,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Lấy thông tin tài khoản
      .addCase(layThongTinTaiKhoan.pending, (state) => {
        state.dangTai = true;
      })
      .addCase(layThongTinTaiKhoan.fulfilled, (state, action) => {
        state.dangTai = false;
        state.thongTinTaiKhoan = action.payload;
      })
      .addCase(layThongTinTaiKhoan.rejected, (state, action) => {
        state.dangTai = false;
        state.loi = action.payload;
      });
  },
});

export default profileSlice.reducer;
