import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 1. Import các Provider để cung cấp dữ liệu cho toàn bộ ứng dụng
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import VnPaySandbox from './pages/checkout/VnPaySandbox';

// Import các Component cấu trúc chung
import Header from './components/Header';
import Footer from './components/Footer';

// Import các trang
import Home from './pages/home';
import Shop from './pages/shop';
import ProductDetail from './pages/product-detail';
import Blog from './pages/blog';
import BlogDetail from './pages/blog-detail';
import Cart from './pages/cart';
import Checkout from './pages/checkout';
import AuthForm from './pages/auth/AuthForm';
import Profile from './pages/profile';
import FAQ from './pages/support/FAQ';
import Shipping from './pages/support/Shipping';
import Warranty from './pages/support/Warranty';
import Contact from './pages/contact';

function App() {
    return (
        // 2. Bọc các Provider bên ngoài Router
        <AuthProvider>
            <CartProvider>
                <Router>
                    <div className="d-flex flex-column min-vh-100 bg-light">

                        <main className="flex-grow-1">
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/shop" element={<Shop />} />
                                <Route path="/product/:id" element={<ProductDetail />} />
                                <Route path="/blog" element={<Blog />} />
                                <Route path="/blog/:id" element={<BlogDetail />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/checkout" element={<Checkout />} />
                                <Route path="/vnpay-sandbox" element={<VnPaySandbox />} />

                                {/* Các route xác thực & tài khoản */}
                                <Route path="/login" element={<AuthForm isLogin={true} />} />
                                <Route path="/register" element={<AuthForm isLogin={false} />} />
                                <Route path="/profile" element={<Profile />} />

                                {/* Các trang hỗ trợ (Footer) */}
                                <Route path="/faq" element={<FAQ />} />
                                <Route path="/shipping" element={<Shipping />} />
                                <Route path="/warranty" element={<Warranty />} />
                                <Route path="/contact" element={<Contact />} />
                            </Routes>
                        </main>

                    </div>
                </Router>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;