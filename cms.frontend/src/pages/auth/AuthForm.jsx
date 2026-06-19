import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';

const AuthForm = ({ isLogin = true }) => {
    const [formData, setFormData] = useState({ email: '', password: '', name: '' });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    // Styles trực tiếp cho các phần tử
    const styles = {
        card: {
            borderRadius: '15px',
            border: 'none',
            transition: 'transform 0.3s ease',
            backgroundColor: '#ffffff'
        },
        input: {
            borderRadius: '10px',
            padding: '12px',
            border: '1px solid #ced4da'
        },
        button: {
            borderRadius: '10px',
            fontWeight: 'bold',
            marginTop: '10px',
            transition: 'background-color 0.3s'
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        setLoading(true);

        if (isLogin) {
            // ĐĂ​NG NHẬP — Gọi API thật
            try {
                const response = await axios.post('https://localhost:7130/api/auth/login', {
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
            // ĐĂ​NG KÝ — giữ nguyên logic cũ
            try {
                const response = await axios.post('https://localhost:7130/api/auth/register', {
                    username: formData.email,
                    password: formData.password,
                    fullName: formData.name
                });
                setMessage(response.data.message || 'Đăng ký thành công! Bạn có thể đăng nhập ngay.');
                setFormData({ email: '', password: '', name: '' });
            } catch (err) {
                setError(err.response?.data?.message || 'Đã xảy ra lỗi trong quá trình đăng ký.');
            }
        }
        setLoading(false);
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    {/* Thêm hiệu ứng shadow-lg để thẻ card nổi bật */}
                    <div className="card shadow-lg p-4" style={styles.card}>
                        <h2 className="text-center mb-4 fw-bold" style={{ color: '#333' }}>
                            {isLogin ? "Chào mừng trở lại" : "Tạo tài khoản mới"}
                        </h2>

                        {message && <div className="alert alert-success" role="alert">{message}</div>}
                        {error && <div className="alert alert-danger" role="alert">{error}</div>}

                        <form onSubmit={handleSubmit}>
                            {!isLogin && (
                                <div className="mb-3">
                                    <label className="form-label text-muted">Họ và tên</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        style={styles.input}
                                        placeholder="Nhập tên của bạn"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                            )}
                            <div className="mb-3">
                                <label className="form-label text-muted">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    style={styles.input}
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="form-label text-muted">Mật khẩu</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    style={styles.input}
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn btn-dark w-100 py-3" style={styles.button} disabled={loading}>
                                {loading ? "Đang xử lý..." : (isLogin ? "Đăng nhập" : "Đăng ký")}
                            </button>
                        </form>

                        <div className="mt-4 text-center">
                            <span className="text-muted">
                                {isLogin ? "Chưa có tài khoản? " : "Đã có tài khoản? "}
                            </span>
                            <a href={isLogin ? "/register" : "/login"}
                                className="text-danger fw-bold text-decoration-none">
                                {isLogin ? "Đăng ký ngay" : "Đăng nhập ngay"}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthForm;