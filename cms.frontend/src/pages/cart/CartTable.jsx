import React, { useContext } from 'react';
import { CartContext } from '../../context/CartContext';

const CartTable = () => {
    const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);

    return (
        <div>
            {/* Header giả */}
            <div className="d-none d-md-flex text-secondary mb-3 px-3" style={{ fontSize: '0.9rem' }}>
                <div style={{ flex: '2' }}>Sản phẩm</div>
                <div style={{ flex: '1' }}>Giá</div>
                <div style={{ flex: '1', textAlign: 'center' }}>Số lượng</div>
                <div style={{ flex: '1.5', textAlign: 'center' }}>Thành tiền</div>
                <div style={{ width: '50px', textAlign: 'center' }}>Thao tác</div>
            </div>

            {/* Danh sách thẻ sản phẩm */}
            {cartItems.length > 0 ? (
                cartItems.map((item) => {
                    const price = typeof item.price === 'number' ? item.price : 0;
                    const quantity = item.quantity || 1;
                    const subtotal = price * quantity;
                    
                    return (
                        <div 
                            key={item.id} 
                            className="d-flex flex-column flex-md-row align-items-md-center p-3 mb-3 rounded-4 shadow-sm"
                            style={{ background: '#1c1c1f', border: '1px solid rgba(255,255,255,0.05)' }}
                        >
                            {/* Cột 1: Hình ảnh & Tên */}
                            <div className="d-flex align-items-center mb-3 mb-md-0" style={{ flex: '2' }}>
                                <div 
                                    className="p-2 me-3 rounded-3 d-flex align-items-center justify-content-center" 
                                    style={{ background: '#fff', width: '80px', height: '80px' }}
                                >
                                    <img
                                        src={item.imageUrl ? (item.imageUrl.startsWith('http') ? item.imageUrl : `${process.env.REACT_APP_IMAGE_BASE_URL || 'https://localhost:7130'}${item.imageUrl}`) : `https://picsum.photos/seed/${item.id}/60/60`}
                                        alt={item.name}
                                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                                    />
                                </div>
                                <div>
                                    <div className="fw-bold text-white mb-1">{item.name}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#888' }}>Chuột thông cơ công sở</div>
                                </div>
                            </div>

                            {/* Cột 2: Giá */}
                            <div className="mb-2 mb-md-0 fw-bold" style={{ flex: '1', color: '#ff4d4d' }}>
                                {price.toLocaleString('vi-VN')} ₫
                            </div>

                            {/* Cột 3: Số lượng (Nút pill) */}
                            <div className="mb-2 mb-md-0 d-flex justify-content-md-center" style={{ flex: '1' }}>
                                <div className="d-flex align-items-center rounded-pill" style={{ border: '1px solid rgba(255,255,255,0.2)', padding: '5px 15px' }}>
                                    <button
                                        className="btn btn-sm text-white border-0 p-0"
                                        onClick={() => updateQuantity(item.id, quantity - 1)}
                                        style={{ background: 'transparent' }}
                                    ><i className="bi bi-dash"></i></button>
                                    <span className="mx-3 fw-bold text-white">{quantity}</span>
                                    <button
                                        className="btn btn-sm text-white border-0 p-0"
                                        onClick={() => updateQuantity(item.id, quantity + 1)}
                                        style={{ background: 'transparent' }}
                                    ><i className="bi bi-plus"></i></button>
                                </div>
                            </div>

                            {/* Cột 4: Thành tiền */}
                            <div className="mb-3 mb-md-0 text-md-center text-white" style={{ flex: '1.5', fontSize: '0.9rem' }}>
                                <span className="d-md-none text-secondary me-2">Thành tiền:</span>
                                <span className="fw-bold text-white fs-6">{subtotal.toLocaleString('vi-VN')} ₫</span>
                            </div>

                            {/* Cột 5: Xóa */}
                            <div style={{ width: '50px', textAlign: 'center' }}>
                                <button
                                    className="btn btn-sm border-0"
                                    onClick={() => removeFromCart(item.id)}
                                    style={{ color: '#888', background: 'transparent' }}
                                    onMouseOver={(e) => e.target.style.color = '#ff4d4d'}
                                    onMouseOut={(e) => e.target.style.color = '#888'}
                                    title="Xóa sản phẩm"
                                >
                                    <i className="bi bi-trash3 fs-5"></i>
                                </button>
                            </div>
                        </div>
                    );
                })
            ) : (
                <div className="text-center py-5 rounded-4" style={{ background: '#1c1c1f', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <i className="bi bi-cart-x text-secondary" style={{ fontSize: '4rem', opacity: 0.5 }}></i>
                    <p className="mt-3 text-secondary">Giỏ hàng của bạn đang trống.</p>
                </div>
            )}
        </div>
    );
};
export default CartTable;