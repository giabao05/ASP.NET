import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';

const ProductInfo = ({ product }) => {
    const { addToCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    if (!product) return null;

    const handleAddToCart = () => {
        addToCart(product);
    };

    const handleBuyNow = () => {
        const success = addToCart(product);
        if (success) {
            if (!user) {
                alert("Bạn cần đăng nhập để tiến hành thanh toán!");
                navigate('/login');
            } else {
                navigate('/checkout');
            }
        }
    };

    const imageUrl = product.imageUrl 
        ? (product.imageUrl.startsWith('http') ? product.imageUrl : `${process.env.REACT_APP_IMAGE_BASE_URL || 'https://localhost:7130'}${product.imageUrl}`) 
        : "https://picsum.photos/500";

    return (
        <div>
            {/* Khối chính (Hình ảnh + Thông tin) */}
            <div className="p-4 p-md-5 mb-5" style={{ background: '#1c1c1f', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
                <div className="row g-5">
                    
                    {/* ===== CỘT TRÁI: HÌNH ẢNH ===== */}
                    <div className="col-lg-6">
                        {/* Hình chính */}
                        <div 
                            className="p-4 d-flex align-items-center justify-content-center h-100"
                            style={{ 
                                background: '#141416', 
                                borderRadius: '15px',
                                minHeight: '350px',
                                border: '1px solid rgba(255,255,255,0.05)'
                            }}
                        >
                            <img
                                src={imageUrl}
                                alt={product.name}
                                className="img-fluid"
                                style={{ filter: 'drop-shadow(0 15px 15px rgba(0,0,0,0.5))', maxHeight: '300px', objectFit: 'contain' }}
                            />
                        </div>
                    </div>

                    {/* ===== CỘT PHẢI: THÔNG TIN CHI TIẾT ===== */}
                    <div className="col-lg-6 d-flex flex-column justify-content-center">
                        <h1 className="fw-bold text-white mb-2" style={{ fontSize: '2.5rem' }}>{product.name}</h1>
                        <div className="fw-bold mb-4" style={{ color: '#ff4d4d', fontSize: '2.5rem' }}>
                            {product.price ? product.price.toLocaleString('vi-VN') + ' ₫' : '0 ₫'}
                        </div>
                        <p className="mb-4" style={{ color: '#aaa', fontSize: '1.1rem' }}>
                            {product.description || "Chuột có dây phổ thông cho công sở."}
                        </p>

                        {/* 2 Nút Mua hàng */}
                        <div className="d-flex gap-3 mb-4">
                            <button
                                onClick={handleAddToCart}
                                className="btn text-white fw-bold d-flex align-items-center justify-content-center gap-2 px-4 py-3"
                                style={{ 
                                    borderRadius: '50px',
                                    background: '#2a2a2d',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    transition: 'all 0.3s',
                                    flex: 1
                                }}
                            >
                                <i className="bi bi-cart3 fs-5"></i> Thêm vào giỏ
                            </button>
                            <button
                                onClick={handleBuyNow}
                                className="btn fw-bold text-white d-flex align-items-center justify-content-center gap-2 px-4 py-3"
                                style={{ 
                                    borderRadius: '50px',
                                    background: 'linear-gradient(90deg, #ff4d4d, #cc0000)',
                                    border: 'none',
                                    boxShadow: '0 0 20px rgba(255,77,77,0.4)',
                                    transition: 'all 0.3s',
                                    flex: 1
                                }}
                            >
                                <i className="bi bi-lightning-charge fs-5"></i> Mua ngay
                            </button>
                        </div>

                        {/* Khối chính sách 2 ô */}
                        <div className="d-flex gap-3 mb-4">
                            <div className="flex-fill p-3 d-flex align-items-center gap-3" style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: '15px', background: 'rgba(255,255,255,0.02)' }}>
                                <i className="bi bi-shield-check fs-4 text-secondary"></i>
                                <span style={{ color: '#ccc', fontSize: '0.9rem' }}>Bảo hành chính hãng 24 tháng</span>
                            </div>
                            <div className="flex-fill p-3 d-flex align-items-center gap-3" style={{ border: '1px solid rgba(255,255,255,0.1)', borderRadius: '15px', background: 'rgba(255,255,255,0.02)' }}>
                                <i className="bi bi-clock fs-4 text-secondary"></i>
                                <span style={{ color: '#ccc', fontSize: '0.9rem' }}>Giao hàng hỏa tốc trong 2 giờ</span>
                            </div>
                        </div>

                        {/* Mô tả dài */}
                        <p style={{ color: '#999', fontSize: '0.95rem', lineHeight: '1.6' }}>
                            Trải nghiệm sự thoải mái với thiết kế đối xứng, cảm biến quang học chính xác và kết nối USB-A ổn định. Chuột {product.name} là sự lựa chọn tối ưu cho công việc văn phòng hàng ngày.
                        </p>
                    </div>

                </div>
            </div>

            {/* Thông số kỹ thuật */}
            <div>
                <h4 className="fw-bold mb-3" style={{ color: '#ff4d4d' }}>Thông số kỹ thuật</h4>
                <div className="p-4" style={{ background: '#1c1c1f', borderRadius: '15px' }}>
                    <div className="d-flex border-bottom pb-3 mb-3" style={{ borderColor: 'rgba(255,255,255,0.1) !important' }}>
                        <div className="fw-bold" style={{ width: '200px', color: '#888' }}>Danh mục</div>
                        <div className="text-white">{product.categoryProduct?.name || "Chuột Văn Phòng"}</div>
                    </div>
                    <div className="d-flex border-bottom pb-3 mb-3" style={{ borderColor: 'rgba(255,255,255,0.1) !important' }}>
                        <div className="fw-bold" style={{ width: '200px', color: '#888' }}>Tồn kho</div>
                        <div className="text-white">{product.stockQuantity} sản phẩm</div>
                    </div>
                    <div className="d-flex">
                        <div className="fw-bold" style={{ width: '200px', color: '#888' }}>Mô tả</div>
                        <div className="text-white" style={{ flex: 1 }}>{product.description || "Chuột có dây phổ thông cho công sở."}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductInfo;