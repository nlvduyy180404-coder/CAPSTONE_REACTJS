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
          className="w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500 py-3.5 mt-2 text-[15px] font-bold text-white transition-all hover:from-orange-400 hover:to-amber-400 disabled:opacity-50 disabled:hover:from-orange-500 box-glow transform hover:-translate-y-0.5 shadow-[0_0_20px_rgba(249,115,22,0.3)] flex items-center justify-center gap-2"
        >
          {dangTai ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ĐANG XỬ LÝ...
            </>
          ) : "ĐĂNG KÝ"}
        </button>
      </form>

      <p className="mt-8 text-center text-[15px] text-gray-400">
        Đã có tài khoản?{" "}
        <NavLink
          to="/dang-nhap"
          className="font-bold text-orange-400 hover:text-orange-300 transition-colors"
        >
          Đăng nhập
        </NavLink>
      </p>
    </KhungXacThuc>
  );
}
