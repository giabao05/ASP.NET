import React, { useState, useContext } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';
import { orderService } from '../../services/orderService';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const Checkout = () => {
    const { user } = useContext(AuthContext);
    const { cartItems, getCartTotal, clearCart } = useContext(CartContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: user?.name || '',
        email: user?.email || '',
        phone: '',
        address: '',
        paymentMethod: 'COD'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (cartItems.length === 0) {
            alert("Giỏ hàng đang trống!");
            return;
        }
        setLoading(true);
        try {
            const orderData = {
                customerFullName: formData.fullName,
                customerEmail: formData.email,
                customerPhone: formData.phone,
                customerAddress: formData.address,
                paymentMethod: formData.paymentMethod,
                notes: '',
                items: cartItems.map(item => ({
                    productId: item.id,
                    quantity: item.quantity || 1,
                    unitPrice: item.price
                }))
            };
            const response = await orderService.createOrder(orderData);
            
            if (response.vnpayUrl) {
                // Chuyển hướng sang trang VNPay Mock
                window.location.href = response.vnpayUrl;
            } else {
                clearCart();
                alert("🎉 Đặt hàng thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.");
                navigate('/');
            }
        } catch (err) {
            alert("Đặt hàng thất bại: " + (err.response?.data?.message || err.message));
        }
        setLoading(false);
    };

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const total = getCartTotal();

    return (
        <div className="checkout-page">
            <Header />
            <div className="container py-5">
                <h2 className="mb-4 fw-bold">Thông tin thanh toán</h2>
                <form onSubmit={handleSubmit} className="row">
                    <div className="col-lg-8">
                        <div className="card p-4 shadow-sm">
                            <div className="mb-3">
                                <label className="form-label">Họ và tên</label>
                                <input type="text" name="fullName" className="form-control" value={formData.fullName} onChange={handleChange} required />
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Email</label>
                                    <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Số điện thoại</label>
                                    <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Địa chỉ giao hàng</label>
                                <textarea name="address" className="form-control" rows="3" value={formData.address} onChange={handleChange} required></textarea>
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold">Phương thức thanh toán</label>
                                <div className="form-check border p-3 rounded mb-2 bg-white">
                                    <input className="form-check-input" type="radio" name="paymentMethod" value="COD" 
                                           checked={formData.paymentMethod === 'COD'} onChange={handleChange} id="payCOD"/>
                                    <label className="form-check-label w-100" htmlFor="payCOD">
                                        <i className="bi bi-cash-coin text-success me-2"></i> Thanh toán khi nhận hàng (COD)
                                    </label>
                                </div>
                                <div className="form-check border p-3 rounded bg-white">
                                    <input className="form-check-input" type="radio" name="paymentMethod" value="VNPAY" 
                                           checked={formData.paymentMethod === 'VNPAY'} onChange={handleChange} id="payVNPay"/>
                                    <label className="form-check-label w-100" htmlFor="payVNPay">
                                        <i className="bi bi-credit-card-2-front text-primary me-2"></i> Thanh toán qua VNPay (Sandbox)
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="card p-4 shadow-sm bg-light">
                            <h4>Đơn hàng của bạn</h4>
                            <hr />
                            {cartItems.map(item => (
                                <div key={item.id} className="d-flex justify-content-between mb-2">
                                    <span className="text-muted small">{item.name} × {item.quantity || 1}</span>
                                    <span className="fw-bold small">
                                        {((item.price || 0) * (item.quantity || 1)).toLocaleString('vi-VN')} ₫
                                    </span>
                                </div>
                            ))}
                            <hr />
                            <div className="d-flex justify-content-between my-2">
                                <span className="fw-bold">Tổng tiền:</span>
                                <strong className="text-danger fs-5">{total.toLocaleString('vi-VN')} ₫</strong>
                            </div>
                            <button type="submit" className="btn btn-dark w-100 mt-3" disabled={loading || cartItems.length === 0}>
                                {loading ? "Đang xử lý..." : "XÁC NHẬN ĐẶT HÀNG"}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
            <Footer />
        </div>
    );
};

export default Checkout;