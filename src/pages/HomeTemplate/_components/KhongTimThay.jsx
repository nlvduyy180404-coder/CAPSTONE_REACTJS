import { NavLink } from "react-router-dom";

export default function KhongTimThay() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-screen-xl flex-col items-center justify-center px-4 text-center">
      <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-7xl font-extrabold text-transparent">
        404
      </span>
      <h1 className="mt-4 text-2xl font-bold text-white">
        Không tìm thấy trang
      </h1>
      <p className="mt-2 text-gray-400">
        Trang bạn tìm không tồn tại hoặc đã bị di chuyển.
      </p>

      <NavLink
        to="/"
        className="mt-6 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-purple-500 hover:to-blue-500"
      >
        Về trang chủ
      </NavLink>
    </div>
  );
}
