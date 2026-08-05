import { Outlet } from "react-router-dom";
import Footer from "./_components/Footer";
import Header from "./_components/Header";
import NenTrangTri from "./_components/NenTrangTri";

export default function HomeTemplate() {
  return (
    <div className="relative z-0 flex min-h-screen flex-col">
      <NenTrangTri />
      <Header />

      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
