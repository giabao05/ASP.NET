import axios from 'axios';

// Lấy URL từ file .env hoặc dùng cổng của Backend
const axiosClient = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'https://localhost:7130/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Thêm interceptor để tự động gắn Token vào mọi request gửi lên Backend
axiosClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('jwt_token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Thêm interceptor xử lý dữ liệu response
axiosClient.interceptors.response.use(
    (response) => response.data,
    (error) => Promise.reject(error)
);

export default axiosClient;