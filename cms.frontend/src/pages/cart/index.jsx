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
        <div className="cart-page">
            <Header />
            <div className="container py-5">
                <h2 className="mb-4 fw-bold">Giỏ hàng của bạn</h2>
                <div className="row">
                    <div className="col-lg-8">
                        {/* Bảng danh sách sản phẩm */}
                        <CartTable />
                    </div>
                    <div className="col-lg-4">
                        {/* Khối tóm tắt đơn hàng */}
                        <div className="card p-4 shadow-sm">
                            <h4 className="mb-3">Tổng cộng</h4>
                            <div className="d-flex justify-content-between">
                                <span>Tạm tính ({cartItems.length} sản phẩm):</span>
                                <strong className="text-danger">{total.toLocaleString('vi-VN')} ₫</strong>
                            </div>
                            <hr />
                            <button
                                onClick={handleCheckout}
                                className="btn btn-dark w-100 mt-3"
                                disabled={cartItems.length === 0}
                            >
                                THANH TOÁN NGAY
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};
export default Cart;