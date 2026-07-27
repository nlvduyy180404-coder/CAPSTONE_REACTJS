import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/user/Login';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminFilms from './pages/admin/AdminFilms';
import AdminShowtimes from './pages/admin/AdminShowtimes';
import AdminCinemas from './pages/admin/AdminCinemas';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dangnhap" element={<Login />} />
        
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="films" element={<AdminFilms />} />
          <Route path="cinemas" element={<AdminCinemas />} />
          <Route path="showtimes" element={<AdminShowtimes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
