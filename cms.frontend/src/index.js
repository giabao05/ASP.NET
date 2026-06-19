import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Import CSS
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Quan trọng: Thêm cái này để icon chạy được
import './index.css'; // Đảm bảo bạn có file này để chứa các CSS tùy chỉnh

// Import Context để quản lý dữ liệu toàn cục
import { CartProvider } from './context/CartContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        {/* CartProvider bọc App để tất cả các trang đều dùng được giỏ hàng */}
        <CartProvider>
            <App />
        </CartProvider>
    </React.StrictMode>
);