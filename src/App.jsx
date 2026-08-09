import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/user/Login';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminFilms from './pages/admin/AdminFilms';
import AdminFilmsAddNew from './pages/admin/AdminFilmsAddNew';
import AdminFilmsEdit from './pages/admin/AdminFilmsEdit';
import AdminFilmsShowtime from './pages/admin/AdminFilmsShowtime';
import AdminUsersAddNew from './pages/admin/AdminUsersAddNew';
import AdminUsersEdit from './pages/admin/AdminUsersEdit';
import AdminShowtimes from './pages/admin/AdminShowtimes';
import AdminCinemas from './pages/admin/AdminCinemas';
import HomeTemplate from './pages/HomeTemplate/index.jsx';
import Profile from './pages/HomeTemplate/Profile/Profile';
import Home from './pages/HomeTemplate/Home/Home.jsx';
import ListMovie from './pages/HomeTemplate/ListMovie/ListMovie.jsx';
import DetailMovie from './pages/HomeTemplate/DetailMovie/DetailMovie.jsx';
import CinemaSystem from './pages/HomeTemplate/CinemaSystem/CinemaSystem.jsx';
import CustomerLogin from './pages/HomeTemplate/Login/Login.jsx';
import CustomerRegister from './pages/HomeTemplate/Register/Register.jsx';
import Booking from './pages/HomeTemplate/Booking/Booking.jsx';
import BaoVeRoute from './pages/HomeTemplate/_components/BaoVeRoute.jsx';
import KhongTimThay from './pages/HomeTemplate/_components/KhongTimThay.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Trang khách hàng (HomeTemplate) */}
        <Route path="/" element={<HomeTemplate />}>
          <Route index element={<Home />} />
          <Route path="list-movie" element={<ListMovie />} />
          <Route path="list-movie/:id" element={<DetailMovie />} />
          <Route path="detail/:id" element={<Navigate to="/list-movie/:id" replace />} />
          <Route path="cinema-system" element={<CinemaSystem />} />
          <Route path="dang-nhap" element={<CustomerLogin />} />
          <Route path="dang-ky" element={<CustomerRegister />} />
          <Route
            path="booking/:maLichChieu"
            element={
              <BaoVeRoute>
                <Booking />
              </BaoVeRoute>
            }
          />
          <Route 
            path="thongtincanhan" 
            element={
              <BaoVeRoute>
                <Profile />
              </BaoVeRoute>
            } 
          />
          <Route path="*" element={<KhongTimThay />} />
        </Route>

        {/* Trang quản trị */}
        <Route path="/login" element={<Login />} />
        <Route path="/dangnhap" element={<Login />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="users/addnew" element={<AdminUsersAddNew />} />
          <Route path="users/edit/:id" element={<AdminUsersEdit />} />
          <Route path="films" element={<AdminFilms />} />
          <Route path="films/addnew" element={<AdminFilmsAddNew />} />
          <Route path="films/edit/:id" element={<AdminFilmsEdit />} />
          <Route path="films/showtime/:id" element={<AdminFilmsShowtime />} />
          <Route path="cinemas" element={<AdminCinemas />} />
          <Route path="showtimes" element={<AdminShowtimes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
