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
          className="w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500 py-3.5 mt-2 text-[15px] font-bold text-white transition-all hover:from-orange-400 hover:to-amber-400 disabled:opacity-50 disabled:hover:from-orange-500 box-glow transform hover:-translate-y-0.5 shadow-[0_0_20px_rgba(249,115,22,0.3)] flex items-center justify-center gap-2"
        >
          {dangTai ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ĐANG XỬ LÝ...
            </>
          ) : "ĐĂNG NHẬP"}
        </button>
      </form>

      <p className="mt-8 text-center text-[15px] text-gray-400">
        Chưa có tài khoản?{" "}
        <NavLink
          to="/dang-ky"
          className="font-bold text-orange-400 hover:text-orange-300 transition-colors"
        >
          Đăng ký ngay
        </NavLink>
      </p>
    </KhungXacThuc>
  );
}
