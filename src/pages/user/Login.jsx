import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login and redirect to admin
    navigate('/admin/films');
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">ĐĂNG NHẬP</h2>
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="taiKhoan">Tài khoản</label>
            <input 
              type="text" 
              id="taiKhoan" 
              placeholder="Nhập tài khoản" 
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="matKhau">Mật khẩu</label>
            <input 
              type="password" 
              id="matKhau" 
              placeholder="Nhập mật khẩu" 
              required 
            />
          </div>

          <div className="login-actions">
            <button type="submit" className="btn-login">Đăng nhập</button>
            <button type="button" className="btn-register">Đăng ký -&gt;</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
