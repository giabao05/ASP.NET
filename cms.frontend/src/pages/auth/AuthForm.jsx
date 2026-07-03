import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const AuthForm = ({ isLogin = true }) => {
    const [formData, setFormData] = useState({ email: '', password: '', name: '', otp: '', newPassword: '' });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    // 0: Normal, 1: Input Email, 2: Input OTP, 3: Input New Password
    const [forgotMode, setForgotMode] = useState(0); 
    
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    // Styles trực tiếp cho các phần tử
    const styles = {
        card: {
            borderRadius: '16px',
            border: '1px solid #2a2a2a',
            transition: 'transform 0.3s ease',
            backgroundColor: '#181818',
            boxShadow: '0 15px 35px rgba(0,0,0,0.6)'
        },
        input: {
            borderRadius: '10px',
            padding: '14px 16px',
            border: '1px solid #333',
            backgroundColor: '#121212',
            color: '#fff',
            fontSize: '1rem',
            transition: 'border-color 0.3s, box-shadow 0.3s'
        },
        button: {
            borderRadius: '10px',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            marginTop: '10px',
            transition: 'transform 0.2s, box-shadow 0.2s',
            background: 'linear-gradient(90deg, #ff416c, #ff4b2b)',
            border: 'none',
            color: 'white',
            boxShadow: '0 8px 20px rgba(255, 75, 43, 0.4)'
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        setLoading(true);

        if (forgotMode === 1) {
            // Yêu cầu OTP
            try {
                const response = await axios.post(`${process.env.REACT_APP_API_URL}/auth/forgot-password`, {
                    email: formData.email
                });
                setMessage(response.data.message || 'Mã OTP đã được gửi đến email của bạn.');
                setForgotMode(2); // Chuyển sang bước nhập OTP
            } catch (err) {
                setError(err.response?.data?.message || 'Không thể gửi OTP. Kiểm tra lại email.');
            }
            setLoading(false);
            return;
        }

        if (forgotMode === 2) {
            // Xác thực OTP
            try {
                const response = await axios.post(`${process.env.REACT_APP_API_URL}/auth/verify-otp`, {
                    email: formData.email,
                    otp: formData.otp
                });
                setMessage(response.data.message || 'Mã OTP hợp lệ. Vui lòng nhập mật khẩu mới.');
                setForgotMode(3); // Chuyển sang bước đổi mật khẩu
            } catch (err) {
                setError(err.response?.data?.message || 'Mã OTP không hợp lệ hoặc đã hết hạn.');
            }
            setLoading(false);
            return;
        }

        if (forgotMode === 3) {
            // Đặt lại mật khẩu
            try {
                const response = await axios.post(`${process.env.REACT_APP_API_URL}/auth/reset-password`, {
                    email: formData.email,
                    otp: formData.otp,
                    newPassword: formData.newPassword
                });
                setMessage(response.data.message || 'Mật khẩu đã được đặt lại thành công!');
                setForgotMode(0); // Quay về đăng nhập
                setFormData({ ...formData, password: '', otp: '', newPassword: '' });
            } catch (err) {
                setError(err.response?.data?.message || 'Có lỗi xảy ra khi đặt lại mật khẩu.');
            }
            setLoading(false);
            return;
        }

        if (isLogin) {
            // ĐĂNG NHẬP — Gọi API thật
            try {
                const response = await axios.post(`${process.env.REACT_APP_API_URL}/auth/login`, {
                    username: formData.email,
                    password: formData.password
                });
                // Lưu user và token vào AuthContext
                login({
                    id: response.data.user.id,
                    name: response.data.user.fullName,
                    email: response.data.user.username,
                    role: response.data.user.role
                }, response.data.token);
                navigate('/'); // Về trang chủ
            } catch (err) {
                setError(err.response?.data?.message || 'Đăng nhập thất bại. Kiểm tra lại email và mật khẩu.');
            }
        } else {
            // ĐĂNG KÝ — giữ nguyên logic cũ
            try {
                const response = await axios.post(`${process.env.REACT_APP_API_URL}/auth/register`, {
                    username: formData.email,
                    password: formData.password,
                    fullName: formData.name
                });
                setMessage(response.data.message || 'Đăng ký thành công! Bạn có thể đăng nhập ngay.');
                setFormData({ email: '', password: '', name: '', otp: '', newPassword: '' });
            } catch (err) {
                setError(err.response?.data?.message || 'Đã xảy ra lỗi trong quá trình đăng ký.');
            }
        }
        setLoading(false);
    };

    return (
        <div style={{ backgroundColor: '#0a0a0a', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
            <style>
                {`
                .dark-auth-input:focus {
                    outline: none;
                    border-color: #ff416c !important;
                    box-shadow: 0 0 10px rgba(255, 65, 108, 0.5) !important;
                }
                .dark-auth-input::placeholder {
                    color: #666;
                }
                .auth-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 12px 25px rgba(255, 75, 43, 0.6) !important;
                }
                .auth-btn:active {
                    transform: translateY(1px);
                }
                `}
            </style>
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        <div className="card p-4 p-md-5" style={styles.card}>
                            <h2 className="text-center mb-4 fw-bold" style={{ color: '#fff', letterSpacing: '0.5px' }}>
                                {forgotMode === 1 ? "Quên mật khẩu" : 
                                 forgotMode === 2 ? "Xác minh OTP" : 
                                 forgotMode === 3 ? "Đặt lại mật khẩu" : 
                                 (isLogin ? "Chào mừng trở lại" : "Tạo tài khoản mới")}
                            </h2>

                            {message && <div className="alert alert-success border-0 text-white" style={{ backgroundColor: '#28a745' }} role="alert">{message}</div>}
                            {error && <div className="alert alert-danger border-0 text-white" style={{ backgroundColor: '#dc3545' }} role="alert">{error}</div>}

                            <form onSubmit={handleSubmit}>
                                {forgotMode === 0 && !isLogin && (
                                    <div className="mb-4">
                                        <label className="form-label" style={{ color: '#aaa', fontSize: '0.9rem' }}>Họ và tên</label>
                                        <input
                                            type="text"
                                            className="form-control dark-auth-input"
                                            style={styles.input}
                                            placeholder="Nhập tên của bạn"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            required
                                        />
                                    </div>
                                )}

                                {forgotMode !== 99 && (
                                    <div className="mb-4">
                                        <label className="form-label" style={{ color: '#aaa', fontSize: '0.9rem' }}>Email</label>
                                        <input
                                            type="email"
                                            className="form-control dark-auth-input"
                                            style={styles.input}
                                            placeholder="name@example.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value.trim() })}
                                            required
                                            disabled={forgotMode === 2 || forgotMode === 3}
                                        />
                                    </div>
                                )}

                                {forgotMode === 0 && (
                                    <div className="mb-4">
                                        <label className="form-label" style={{ color: '#aaa', fontSize: '0.9rem' }}>Mật khẩu</label>
                                        <input
                                            type="password"
                                            className="form-control dark-auth-input"
                                            style={styles.input}
                                            placeholder="••••••••"
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            required
                                        />
                                    </div>
                                )}

                                {forgotMode === 2 && (
                                    <div className="mb-4">
                                        <label className="form-label" style={{ color: '#aaa', fontSize: '0.9rem' }}>Mã OTP (gửi qua email)</label>
                                        <input
                                            type="text"
                                            className="form-control text-center fs-4 letter-spacing-2 dark-auth-input"
                                            style={styles.input}
                                            placeholder="XXXXXX"
                                            value={formData.otp}
                                            onChange={(e) => setFormData({ ...formData, otp: e.target.value.trim() })}
                                            required
                                        />
                                    </div>
                                )}

                                {forgotMode === 3 && (
                                    <div className="mb-4">
                                        <label className="form-label" style={{ color: '#aaa', fontSize: '0.9rem' }}>Mật khẩu mới</label>
                                        <input
                                            type="password"
                                            className="form-control dark-auth-input"
                                            style={styles.input}
                                            placeholder="••••••••"
                                            value={formData.newPassword}
                                            onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                                            required
                                        />
                                    </div>
                                )}

                                {forgotMode === 0 && isLogin && (
                                    <div className="text-end mb-4">
                                        <button 
                                            type="button" 
                                            className="btn btn-link text-decoration-none p-0"
                                            style={{ color: '#ff416c', fontSize: '0.9rem' }}
                                            onClick={() => { setForgotMode(1); setMessage(''); setError(''); }}
                                        >
                                            Quên mật khẩu?
                                        </button>
                                    </div>
                                )}

                                <button type="submit" className="btn w-100 py-3 auth-btn mt-2" style={styles.button} disabled={loading}>
                                    {loading ? (
                                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    ) : null}
                                    {loading ? "Đang xử lý..." : 
                                     forgotMode === 1 ? "Gửi mã OTP" :
                                     forgotMode === 2 ? "Xác minh OTP" :
                                     forgotMode === 3 ? "Lưu mật khẩu mới" :
                                     (isLogin ? "Đăng nhập" : "Đăng ký")}
                                </button>
                            </form>

                            <div className="mt-5 text-center">
                                {forgotMode !== 0 ? (
                                    <button 
                                        type="button" 
                                        className="btn btn-link text-decoration-none"
                                        style={{ color: '#aaa' }}
                                        onClick={() => { setForgotMode(0); setMessage(''); setError(''); }}
                                    >
                                        <i className="bi bi-arrow-left me-2"></i> Quay lại Đăng nhập
                                    </button>
                                ) : (
                                    <>
                                        <span style={{ color: '#aaa', fontSize: '0.95rem' }}>
                                            {isLogin ? "Chưa có tài khoản? " : "Đã có tài khoản? "}
                                        </span>
                                        <a href={isLogin ? "/register" : "/login"}
                                            className="fw-bold text-decoration-none ms-1"
                                            style={{ color: '#ff416c' }}>
                                            {isLogin ? "Đăng ký ngay" : "Đăng nhập ngay"}
                                        </a>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthForm;