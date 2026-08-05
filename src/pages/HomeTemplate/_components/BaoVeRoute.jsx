import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function BaoVeRoute({ children }) {
  const { nguoiDungHienTai } = useSelector((state) => state.dangNhapReducer);
  const location = useLocation();

  if (!nguoiDungHienTai) {
    return <Navigate to="/dang-nhap" replace state={{ from: location }} />;
  }

  return children;
}
