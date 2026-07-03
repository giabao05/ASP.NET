import React, { useState, useContext } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';
import { orderService } from '../../services/orderService';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import axios from 'axios';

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
        shippingMethod: 'Standard',
        paymentMethod: 'COD',
        notes: ''
    });

    React.useEffect(() => {
        const fetchProfile = async () => {
            if (user?.email || user?.username) {
                try {
                    const username = user?.email || user?.username;
                    const res = await axios.get(`${process.env.REACT_APP_API_URL}/Users/my-profile?username=${username}`);
                    if (res.data) {
                        setFormData(prev => ({
                            ...prev,
                            fullName: res.data.fullName || prev.fullName,
                            phone: res.data.phone || '',
                            address: res.data.address || ''
                        }));
                    }
                } catch (error) {
                    console.error("Lỗi khi lấy thông tin liên hệ:", error);
                }
            }
        };
        fetchProfile();
    }, [user]);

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
                notes: formData.notes,
                items: cartItems.map(item => ({
                    productId: item.id,
                    quantity: item.quantity || 1,
                    unitPrice: item.price
                }))
            };
            const response = await orderService.createOrder(orderData);
            
            if (response.vnpayUrl) {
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

    const inputStyle = {
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.1)',
        color: '#fff',
        borderRadius: '10px'
    };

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
                    
                    <form onSubmit={handleSubmit} className="row g-5">
                        {/* CỘT TRÁI: THÔNG TIN GIAO HÀNG */}
                        <div className="col-lg-7">
                            <h2 className="mb-4 fw-bold text-white">Hoàn tất Đặt hàng & Thanh toán</h2>
                            <h4 className="mb-4 text-white">Thông tin Giao hàng</h4>
                            
                            <div className="mb-4">
                                <label className="form-label" style={{ color: '#ccc' }}>Tên người nhận</label>
                                <input type="text" name="fullName" className="form-control p-3 shadow-none text-white custom-input" style={inputStyle} value={formData.fullName} onChange={handleChange} required placeholder="Gia Bao" />
                                <style>{`
                                    .custom-input::placeholder { color: #666; }
                                    .custom-input:focus {
                                        background-color: rgba(255,255,255,0.05) !important;
                                        border-color: #ff4d4d !important;
                                        color: #fff !important;
                                        box-shadow: 0 0 0 0.25rem rgba(255, 77, 77, 0.25) !important;
                                    }
                                    .custom-input:-webkit-autofill,
                                    .custom-input:-webkit-autofill:hover, 
                                    .custom-input:-webkit-autofill:focus, 
                                    .custom-input:-webkit-autofill:active,
                                    textarea.custom-input:-webkit-autofill,
                                    textarea.custom-input:-webkit-autofill:hover,
                                    textarea.custom-input:-webkit-autofill:focus,
                                    textarea.custom-input:-webkit-autofill:active {
                                        -webkit-box-shadow: 0 0 0 30px #1a1a1c inset !important;
                                        -webkit-text-fill-color: white !important;
                                        transition: background-color 5000s ease-in-out 0s;
                                    }
                                `}</style>
                            </div>

                            <div className="row mb-4">
                                <div className="col-md-6 mb-3 mb-md-0">
                                    <label className="form-label" style={{ color: '#ccc' }}>Số điện thoại</label>
                                    <input type="tel" name="phone" className="form-control p-3 shadow-none text-white custom-input" style={inputStyle} value={formData.phone} onChange={handleChange} required placeholder="09x-xxxx-xxx" />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label" style={{ color: '#ccc' }}>Email</label>
                                    <input type="email" name="email" className="form-control p-3 shadow-none text-white custom-input" style={inputStyle} value={formData.email} onChange={handleChange} required placeholder="giabao@example.com" />
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="form-label" style={{ color: '#ccc' }}>Địa chỉ giao hàng</label>
                                <textarea name="address" className="form-control p-3 shadow-none text-white custom-input" rows="3" style={inputStyle} value={formData.address} onChange={handleChange} required placeholder="Nhập địa chỉ nhận hàng chi tiết..."></textarea>
                            </div>

                            <div className="mb-4">
                                <label className="form-label" style={{ color: '#ccc' }}>Phương thức vận chuyển</label>
                                <select name="shippingMethod" className="form-select p-3 shadow-none text-white custom-input" style={{...inputStyle, backgroundImage: 'none'}} value={formData.shippingMethod} onChange={handleChange}>
                                    <option value="Standard" style={{ color: '#000' }}>Standard (2-3 ngày)</option>
                                    <option value="Fast" style={{ color: '#000' }}>Fast (Trong 2 giờ)</option>
                                </select>
                                <div className="mt-3 ps-2">
                                    <div className="form-check mb-2">
                                        <input className="form-check-input" type="radio" name="shippingMethod" value="Standard" checked={formData.shippingMethod === 'Standard'} onChange={handleChange} style={{ accentColor: '#ff4d4d' }} />
                                        <label className="form-check-label text-white">Standard (2-3 ngày)</label>
                                    </div>
                                    <div className="form-check">
                                        <input className="form-check-input" type="radio" name="shippingMethod" value="Fast" checked={formData.shippingMethod === 'Fast'} onChange={handleChange} style={{ accentColor: '#ff4d4d' }} />
                                        <label className="form-check-label text-white">Fast (Trong 2 giờ)</label>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="form-label" style={{ color: '#ccc' }}>Ghi chú đơn hàng</label>
                                <textarea name="notes" className="form-control p-3 shadow-none text-white custom-input" rows="2" style={inputStyle} value={formData.notes} onChange={handleChange} placeholder="Lưu ý khi giao hàng..."></textarea>
                            </div>
                        </div>

                        {/* CỘT PHẢI: CHI TIẾT ĐƠN HÀNG & THANH TOÁN */}
                        <div className="col-lg-5">
                            <div className="p-4 rounded-4 mb-4" style={{ background: '#1c1c1f', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <h5 className="fw-bold mb-4 text-white">Chi tiết Đơn hàng & Tóm tắt Tổng cộng</h5>
                                
                                <div className="d-flex border-bottom pb-2 mb-3" style={{ color: '#888', fontSize: '0.9rem', borderColor: 'rgba(255,255,255,0.05) !important' }}>
                                    <div style={{ flex: '3' }}>Sản phẩm</div>
                                    <div style={{ flex: '1', textAlign: 'center' }}>Qty</div>
                                    <div style={{ flex: '1.5', textAlign: 'right' }}>Giá</div>
                                    <div style={{ flex: '1.5', textAlign: 'right' }}>Subtotal</div>
                                </div>

                                {cartItems.map(item => (
                                    <div key={item.id} className="d-flex align-items-center mb-3">
                                        <div className="d-flex align-items-center" style={{ flex: '3' }}>
                                            <div className="bg-white rounded p-1 me-2" style={{ width: '40px', height: '40px' }}>
                                                <img src={item.imageUrl ? (item.imageUrl.startsWith('http') ? item.imageUrl : `${process.env.REACT_APP_IMAGE_BASE_URL || 'https://localhost:7130'}${item.imageUrl}`) : `https://picsum.photos/seed/${item.id}/60/60`} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                            </div>
                                            <span className="text-white small text-truncate" title={item.name}>{item.name}</span>
                                        </div>
                                        <div className="text-white small" style={{ flex: '1', textAlign: 'center' }}>{item.quantity || 1}</div>
                                        <div className="text-white small" style={{ flex: '1.5', textAlign: 'right' }}>{(item.price || 0).toLocaleString('vi-VN')} ₫</div>
                                        <div className="text-white small fw-bold" style={{ flex: '1.5', textAlign: 'right' }}>{((item.price || 0) * (item.quantity || 1)).toLocaleString('vi-VN')} ₫</div>
                                    </div>
                                ))}

                                <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} />

                                <div className="d-flex justify-content-between mb-2">
                                    <span style={{ color: '#ccc' }}>Tạm tính (Subtotal)</span>
                                    <span className="text-white">{total.toLocaleString('vi-VN')} ₫</span>
                                </div>
                                <div className="d-flex justify-content-between mb-2">
                                    <span style={{ color: '#ccc' }}>Phí vận chuyển (Standard)</span>
                                    <span className="text-white">0 ₫</span>
                                </div>
                                <div className="d-flex justify-content-between mb-4 border-bottom pb-4" style={{ borderColor: 'rgba(255,255,255,0.05) !important' }}>
                                    <span style={{ color: '#ccc' }}>Giảm giá (Discount)</span>
                                    <span className="text-white">0 ₫</span>
                                </div>

                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <span className="fw-bold text-white fs-6">Tổng thanh toán</span>
                                    <span className="fw-bold fs-4" style={{ color: '#ff4d4d' }}>{total.toLocaleString('vi-VN')} ₫</span>
                                </div>

                                <h6 className="fw-bold mb-3 text-white">Phương thức Thanh toán</h6>
                                <div className="mb-2 d-flex align-items-center">
                                    <input className="form-check-input me-2 mt-0" type="radio" name="paymentMethod" value="COD" checked={formData.paymentMethod === 'COD'} onChange={handleChange} style={{ accentColor: '#ff4d4d' }} id="payCOD"/>
                                    <label className="form-check-label text-white" htmlFor="payCOD">
                                        Thanh toán khi nhận hàng (COD) <i className="bi bi-cash-stack text-success ms-1"></i>
                                    </label>
                                </div>
                                <div className="mb-4 d-flex align-items-center">
                                    <input className="form-check-input me-2 mt-0" type="radio" name="paymentMethod" value="VNPAY" checked={formData.paymentMethod === 'VNPAY'} onChange={handleChange} style={{ accentColor: '#ff4d4d' }} id="payVNPay"/>
                                    <label className="form-check-label text-secondary" htmlFor="payVNPay">
                                        Thanh toán qua Ví điện tử/Thẻ <i className="bi bi-wallet2 text-primary ms-1"></i>
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    className="btn w-100 fw-bold text-white d-flex align-items-center justify-content-center gap-2 py-3 mt-2"
                                    disabled={loading || cartItems.length === 0}
                                    style={{
                                        borderRadius: '50px',
                                        background: cartItems.length === 0 ? '#333' : 'linear-gradient(90deg, #ff4d4d, #cc0000)',
                                        border: 'none',
                                        boxShadow: cartItems.length === 0 ? 'none' : '0 0 20px rgba(255,77,77,0.4)',
                                        transition: 'all 0.3s',
                                        opacity: cartItems.length === 0 ? 0.5 : 1
                                    }}
                                >
                                    {loading ? (
                                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                    ) : (
                                        <><i className="bi bi-lightning-charge fs-5"></i> Xác nhận & Đặt hàng</>
                                    )}
                                </button>
                            </div>

                            {/* 2 Khối chính sách */}
                            <div className="p-3 mb-3 d-flex align-items-center gap-3 rounded-4" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'transparent' }}>
                                <i className="bi bi-shield-check fs-4 text-secondary"></i>
                                <span style={{ color: '#ccc', fontSize: '0.9rem' }}>Bảo hành chính hãng 24 tháng</span>
                            </div>
                            <div className="p-3 d-flex align-items-center gap-3 rounded-4" style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'transparent' }}>
                                <i className="bi bi-clock fs-4 text-secondary"></i>
                                <span style={{ color: '#ccc', fontSize: '0.9rem' }}>Giao hàng hỏa tốc trong 2 giờ</span>
                            </div>
                        </div>

                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Checkout;