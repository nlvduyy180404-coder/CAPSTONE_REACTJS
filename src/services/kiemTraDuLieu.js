export function kiemTraFormDangNhap({ taiKhoan, matKhau }) {
  const loi = {};

  if (!taiKhoan.trim()) {
    loi.taiKhoan = "Vui lòng nhập tài khoản.";
  }
  if (!matKhau) {
    loi.matKhau = "Vui lòng nhập mật khẩu.";
  }

  return loi;
}

export function kiemTraFormDangKy({
  taiKhoan,
  matKhau,
  nhapLaiMatKhau,
  hoTen,
  email,
  soDt,
}) {
  const loi = {};

  if (!taiKhoan.trim()) {
    loi.taiKhoan = "Vui lòng nhập tài khoản.";
  }
  if (!hoTen.trim()) {
    loi.hoTen = "Vui lòng nhập họ tên.";
  }
  if (!email.trim()) {
    loi.email = "Vui lòng nhập email.";
  }
  if (!soDt.trim()) {
    loi.soDt = "Vui lòng nhập số điện thoại.";
  }
  if (!matKhau) {
    loi.matKhau = "Vui lòng nhập mật khẩu.";
  } else if (matKhau.length < 6) {
    loi.matKhau = "Mật khẩu tối thiểu 6 ký tự.";
  }
  if (!nhapLaiMatKhau) {
    loi.nhapLaiMatKhau = "Vui lòng nhập lại mật khẩu.";
  } else if (nhapLaiMatKhau !== matKhau) {
    loi.nhapLaiMatKhau = "Mật khẩu nhập lại không khớp.";
  }

  return loi;
}
