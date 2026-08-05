import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import KhungXacThuc from "../_components/KhungXacThuc";
import TruongNhapLieu from "../_components/TruongNhapLieu";
import { dangKy } from "./slice";
import { kiemTraFormDangKy } from "../../../services/kiemTraDuLieu";

const FORM_TRONG = {
  hoTen: "",
  taiKhoan: "",
  email: "",
  soDt: "",
  matKhau: "",
  nhapLaiMatKhau: "",
};

export default function Register() {
  const dispatch = useDispatch();
  const { dangTai, thanhCong, loi } = useSelector(
    (state) => state.dangKyReducer,
  );

  const [form, setForm] = useState(FORM_TRONG);
  const [loiForm, setLoiForm] = useState({});

  const xuLyThayDoi = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const xuLyGuiForm = (event) => {
    event.preventDefault();

    const loiKiemTra = kiemTraFormDangKy(form);
    setLoiForm(loiKiemTra);
    if (Object.keys(loiKiemTra).length > 0) return;

    dispatch(dangKy(form));
  };

  return (
    <KhungXacThuc
      tieuDe="Đăng ký"
      moTa="Tạo tài khoản mới để bắt đầu đặt vé xem phim."
    >
      {thanhCong && (
        <p
          role="status"
          className="mb-4 rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-400"
        >
          Đăng ký thành công! Bạn có thể đăng nhập ngay bây giờ.
        </p>
      )}

      <form className="space-y-4" onSubmit={xuLyGuiForm}>
        <TruongNhapLieu
          label="Họ tên"
          name="hoTen"
          placeholder="Nhập họ tên"
          value={form.hoTen}
          onChange={xuLyThayDoi}
          error={loiForm.hoTen}
        />
        <TruongNhapLieu
          label="Tài khoản"
          name="taiKhoan"
          placeholder="Nhập tài khoản"
          value={form.taiKhoan}
          onChange={xuLyThayDoi}
          error={loiForm.taiKhoan}
        />
        <TruongNhapLieu
          label="Email"
          type="email"
          name="email"
          placeholder="Nhập email"
          value={form.email}
          onChange={xuLyThayDoi}
          error={loiForm.email}
        />
        <TruongNhapLieu
          label="Số điện thoại"
          type="tel"
          name="soDt"
          placeholder="Nhập số điện thoại"
          value={form.soDt}
          onChange={xuLyThayDoi}
          error={loiForm.soDt}
        />
        <TruongNhapLieu
          label="Mật khẩu"
          type="password"
          name="matKhau"
          placeholder="Nhập mật khẩu"
          value={form.matKhau}
          onChange={xuLyThayDoi}
          error={loiForm.matKhau}
          laMatKhau
        />
        <TruongNhapLieu
          label="Nhập lại mật khẩu"
          type="password"
          name="nhapLaiMatKhau"
          placeholder="Nhập lại mật khẩu"
          value={form.nhapLaiMatKhau}
          onChange={xuLyThayDoi}
          error={loiForm.nhapLaiMatKhau}
          laMatKhau
        />

        {loi && (
          <p role="alert" className="text-sm text-red-400">
            {loi}
          </p>
        )}

        <button
          type="submit"
          disabled={dangTai}
          className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 py-2.5 text-sm font-semibold text-white transition-all hover:from-purple-500 hover:to-blue-500 disabled:opacity-60"
        >
          {dangTai ? "Đang đăng ký..." : "Đăng ký"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-400">
        Đã có tài khoản?{" "}
        <NavLink
          to="/dang-nhap"
          className="font-medium text-purple-400 hover:text-purple-300"
        >
          Đăng nhập
        </NavLink>
      </p>
    </KhungXacThuc>
  );
}
