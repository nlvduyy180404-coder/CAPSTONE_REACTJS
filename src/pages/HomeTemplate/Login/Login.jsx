import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import KhungXacThuc from "../_components/KhungXacThuc";
import TruongNhapLieu from "../_components/TruongNhapLieu";
import { dangNhap } from "./slice";
import { kiemTraFormDangNhap } from "../../../services/kiemTraDuLieu";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { dangTai, loi } = useSelector((state) => state.dangNhapReducer);

  const [form, setForm] = useState({ taiKhoan: "", matKhau: "" });
  const [loiForm, setLoiForm] = useState({});

  const xuLyThayDoi = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const xuLyGuiForm = async (event) => {
    event.preventDefault();

    const loiKiemTra = kiemTraFormDangNhap(form);
    setLoiForm(loiKiemTra);
    if (Object.keys(loiKiemTra).length > 0) return;

    const ketQua = await dispatch(dangNhap(form));
    if (dangNhap.fulfilled.match(ketQua)) {
      const diTiep = location.state?.from;
      navigate(diTiep ? `${diTiep.pathname}${diTiep.search}` : "/", {
        replace: true,
      });
    }
  };

  return (
    <KhungXacThuc
      tieuDe="Đăng nhập"
      moTa="Đăng nhập để đặt vé và quản lý lịch sử xem phim của bạn."
    >
      <form className="space-y-4" onSubmit={xuLyGuiForm}>
        <TruongNhapLieu
          label="Tài khoản"
          name="taiKhoan"
          placeholder="Nhập tài khoản"
          value={form.taiKhoan}
          onChange={xuLyThayDoi}
          error={loiForm.taiKhoan}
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
          {dangTai ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-400">
        Chưa có tài khoản?{" "}
        <NavLink
          to="/dang-ky"
          className="font-medium text-purple-400 hover:text-purple-300"
        >
          Đăng ký ngay
        </NavLink>
      </p>
    </KhungXacThuc>
  );
}
