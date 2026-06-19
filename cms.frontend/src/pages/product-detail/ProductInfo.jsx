import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';

const ProductInfo = ({ product }) => {
    const { addToCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    if (!product) return <p className="text-center py-5">Đang tải thông tin sản phẩm...</p>;

    const handleAddToCart = () => {
        addToCart(product);
        navigate('/cart');
    };

    const handleBuyNow = () => {
        addToCart(product);
        if (!user) {
            alert("Bạn cần đăng nhập để tiến hành thanh toán!");
            navigate('/login');
        } else {
            navigate('/checkout');
        }
    };

    // Inline CSS cho các phần tử đặc thù
    const styles = {
        productCard: {
            padding: '2rem',
            backgroundColor: '#fff',
            borderRadius: '20px',
            border: '1px solid #f0f0f0'
        },
        badge: {
            borderRadius: '5px',
            padding: '5px 12px',
            fontSize: '0.85rem'
        },
        price: {
            fontSize: '2rem',
            letterSpacing: '-1px'
        }
    };

    return (
        <div className="row align-items-center" style={styles.productCard}>
            {/* Hình ảnh sản phẩm */}
            <div className="col-md-6 mb-4 mb-md-0">
                <img
                    src={product.imageUrl ? (product.imageUrl.startsWith('http') ? product.imageUrl : `https://localhost:7130${product.imageUrl}`) : "https://picsum.photos/500"}
                    alt={product.name}
                    className="img-fluid rounded-4 shadow-sm border"
                    style={{ transition: 'transform 0.3s ease', cursor: 'zoom-in' }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
            </div>

            {/* Thông tin chi tiết */}
            <div className="col-md-6 ps-md-5">
                <span className="badge bg-dark mb-3" style={styles.badge}>GAMING GEAR</span>
                <h2 className="fw-bold mb-3 display-6">{product.name}</h2>
                <h3 className="text-danger fw-bold mb-4" style={styles.price}>{product.price ? product.price.toLocaleString('vi-VN') + ' ₫' : '0 ₫'}</h3>
                <p className="lead text-secondary mb-4" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                    {product.description}
                </p>

                {/* Nút bấm hành động */}
                <div className="d-flex gap-3 mb-4">
                    <button
                        onClick={handleAddToCart}
                        className="btn btn-outline-dark btn-lg flex-fill py-3 fw-bold"
                        style={{ borderRadius: '12px' }}
                    >
                        <i className="bi bi-cart-plus me-2"></i> Thêm vào giỏ
                    </button>
                    <button
                        onClick={handleBuyNow}
                        className="btn btn-danger btn-lg flex-fill py-3 shadow-sm fw-bold"
                        style={{ borderRadius: '12px' }}
                    >
                        <i className="bi bi-lightning-charge me-2"></i> Mua ngay
                    </button>
                </div>

                {/* Chính sách hỗ trợ */}
                <div className="bg-light p-4 rounded-4 text-muted border">
                    <div className="mb-3 d-flex align-items-center">
                        <i className="bi bi-shield-check me-3 text-danger" style={{ fontSize: '1.5rem' }}></i>
                        <span>Bảo hành chính hãng 24 tháng</span>
                    </div>
                    <div className="d-flex align-items-center">
                        <i className="bi bi-truck me-3 text-danger" style={{ fontSize: '1.5rem' }}></i>
                        <span>Giao hàng hỏa tốc trong 2 giờ</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductInfo;