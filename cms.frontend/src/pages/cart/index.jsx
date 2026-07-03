import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import CartTable from './CartTable';

const Cart = () => {
    const { user } = useContext(AuthContext);
    const { getCartTotal, cartItems } = useContext(CartContext);
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (!user) {
            alert("Bạn cần đăng nhập để tiến hành thanh toán!");
            navigate('/login');
        } else {
            navigate('/checkout');
        }
    };

    const total = getCartTotal();

    return (
        <div style={{ 
            backgroundColor: '#0f0f11',
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            minHeight: '100vh', 
            color: '#fff' 
        }}>
            <Header />
            <div className="container-fluid py-5" style={{ maxWidth: '1400px' }}>
                <div className="p-4 p-md-5" style={{ background: '#141416', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
                    <h2 className="mb-4 fw-bold text-white">Giỏ hàng của bạn</h2>
                    <div className="row g-5">
                        
                        {/* CỘT TRÁI: DANH SÁCH SẢN PHẨM */}
                        <div className="col-lg-8">
                            <CartTable />
                        </div>
                        
                        {/* CỘT PHẢI: TỔNG CỘNG & THANH TOÁN */}
                        <div className="col-lg-4">
                            {/* Bảng tính toán */}
                            <div className="p-4 rounded-4 mb-4" style={{ background: '#1c1c1f', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <h4 className="fw-bold mb-4 text-white">Tổng cộng Giỏ hàng</h4>
                                
                                <div className="d-flex justify-content-between mb-3 border-bottom pb-3" style={{ borderColor: 'rgba(255,255,255,0.05) !important' }}>
                                    <span style={{ color: '#ccc' }}>Tổng tiền hàng</span>
                                    <span className="fw-bold" style={{ color: '#ff4d4d' }}>{total.toLocaleString('vi-VN')} ₫</span>
                                </div>
                                
                                <div className="d-flex justify-content-between mb-3 border-bottom pb-3" style={{ borderColor: 'rgba(255,255,255,0.05) !important' }}>
                                    <span style={{ color: '#ccc' }}>Ước tính Phí vận chuyển</span>
                                    <span style={{ color: '#888' }}>--</span>
                                </div>
                                
                                <div className="d-flex justify-content-between mb-4 border-bottom pb-3" style={{ borderColor: 'rgba(255,255,255,0.05) !important' }}>
                                    <span style={{ color: '#ccc' }}>Giảm giá</span>
                                    <span className="text-white">- 0 ₫</span>
                                </div>
                                
                                <div className="d-flex justify-content-between mb-4">
                                    <span className="fw-bold text-white fs-5">Tổng thanh toán</span>
                                    <span className="fw-bold fs-4" style={{ color: '#ff4d4d' }}>{total.toLocaleString('vi-VN')} ₫</span>
                                </div>
                                
                                <button
                                    onClick={handleCheckout}
                                    className="btn w-100 fw-bold text-white d-flex align-items-center justify-content-center gap-2 py-3"
                                    disabled={cartItems.length === 0}
                                    style={{
                                        borderRadius: '50px',
                                        background: cartItems.length === 0 ? '#333' : 'linear-gradient(90deg, #ff4d4d, #cc0000)',
                                        border: 'none',
                                        boxShadow: cartItems.length === 0 ? 'none' : '0 0 20px rgba(255,77,77,0.4)',
                                        transition: 'all 0.3s',
                                        opacity: cartItems.length === 0 ? 0.5 : 1
                                    }}
                                >
                                    <i className="bi bi-lightning-charge fs-5"></i> Tiến hành Thanh toán
                                </button>
                            </div>

                            {/* 2 Khối chính sách */}
                            <div className="p-3 mb-3 d-flex align-items-center gap-3 rounded-4" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)' }}>
                                <i className="bi bi-shield-check fs-4 text-secondary"></i>
                                <span style={{ color: '#ccc', fontSize: '0.9rem' }}>Bảo hành chính hãng 24 tháng</span>
                            </div>
                            <div className="p-3 d-flex align-items-center gap-3 rounded-4" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)' }}>
                                <i className="bi bi-clock fs-4 text-secondary"></i>
                                <span style={{ color: '#ccc', fontSize: '0.9rem' }}>Giao hàng hỏa tốc trong 2 giờ</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Cart;