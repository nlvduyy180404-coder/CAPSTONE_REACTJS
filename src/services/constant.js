const DUONG_DAN_GOC = "https://movienew.cybersoft.edu.vn/api/";

const TOKEN_CYBERSOFT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJDUyBEYXRhIDE2IiwiSGV0SGFuU3RyaW5nIjoiMTAvMDEvMjAyNyIsIkhldEhhblRpbWUiOiIxNzk5NTM5MjAwMDAwIiwibmJmIjoxNzgxNDU2NDAwLCJleHAiOjE3OTk2ODY4MDB9.TYB4eEqOa0AoXGGCnVSC18RgvegqLFyLIDE98pmMSEg";

const MA_NHOM = "GP01";

const KHOA_NGUOI_DUNG = "NGUOI_DUNG_DANG_NHAP";

const layNguoiDungTuLocal = () => {
  try {
    const duLieuTho = localStorage.getItem(KHOA_NGUOI_DUNG);
    return duLieuTho ? JSON.parse(duLieuTho) : null;
  } catch {
    return null;
  }
};

const luuNguoiDungVaoLocal = (nguoiDung) => {
  localStorage.setItem(KHOA_NGUOI_DUNG, JSON.stringify(nguoiDung));
};

const xoaNguoiDungKhoiLocal = () => {
  localStorage.removeItem(KHOA_NGUOI_DUNG);
};

export {
  DUONG_DAN_GOC,
  TOKEN_CYBERSOFT,
  MA_NHOM,
  layNguoiDungTuLocal,
  luuNguoiDungVaoLocal,
  xoaNguoiDungKhoiLocal,
};
