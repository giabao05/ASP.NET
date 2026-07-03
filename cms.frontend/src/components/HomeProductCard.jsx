import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const HomeProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleBuyNow = (e) => {
        e.preventDefault();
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

    const handleAddToCart = (e) => {
        e.preventDefault();
        const success = addToCart(product);
        if (success) {
            navigate('/cart');
        }
    };

    // Nếu sản phẩm không có imageUrl, dùng ảnh ngẫu nhiên
    const imageUrl = product.imageUrl 
        ? (product.imageUrl.startsWith('http') ? product.imageUrl : `${process.env.REACT_APP_IMAGE_BASE_URL || 'https://localhost:7130'}${product.imageUrl}`) 
        : `https://picsum.photos/seed/${product.id}/400/300`;

    // Tạo tag dựa trên tên danh mục (ví dụ: Chuột Gaming, Chuột Không Dây...)
    const categoryName = product.categoryName || 'Gaming Gear';

    const cardStyle = {
        background: 'linear-gradient(135deg, rgba(255,255,255,0.8), rgba(255,255,255,0.3))',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.8)',
        borderRadius: '25px',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        boxShadow: '0 15px 35px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative'
    };

    const imageContainerStyle = {
        height: '250px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0',
        position: 'relative',
        overflow: 'hidden' 
    };

    const imageStyle = {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.4s ease'
    };

    const infoStyle = {
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1
    };

    const badgeStyle = {
        backgroundColor: 'rgba(255,255,255,0.7)',
        color: '#333',
        fontSize: '0.75rem',
        padding: '5px 12px',
        borderRadius: '20px',
        fontWeight: 'bold',
        display: 'inline-block',
        marginBottom: '10px',
        border: '1px solid rgba(0,0,0,0.05)',
        alignSelf: 'flex-start'
    };

    const btnStyle = {
        background: 'linear-gradient(90deg, #d32f2f, #ff4d4d)',
        border: 'none',
        borderRadius: '20px',
        color: '#fff',
        padding: '12px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        fontSize: '0.9rem',
        width: '100%',
        transition: 'all 0.3s ease',
        boxShadow: '0 5px 15px rgba(211,47,47,0.3)'
    };

    return (
        <div 
            className="h-100"
            style={cardStyle}
            onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 25px 45px rgba(0,0,0,0.1)';
                const img = e.currentTarget.querySelector('.product-img');
                if (img) img.style.transform = 'scale(1.1) rotate(-5deg)';
            }}
            onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.05)';
                const img = e.currentTarget.querySelector('.product-img');
                if (img) img.style.transform = 'scale(1) rotate(0deg)';
            }}
        >
            <Link to={`/product/${product.id}`} className="text-decoration-none">
                <div style={imageContainerStyle}>
                    <img src={imageUrl} alt={product.name} style={imageStyle} className="product-img" />
                </div>
            </Link>
            
            <div style={infoStyle}>
                <span style={badgeStyle}>{categoryName}</span>
                <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
                    <h5 className="fw-bold mb-1" style={{ fontSize: '1.1rem' }}>
                        {product.name}
                    </h5>
                </Link>
                <div className="text-muted small mb-3">Kết nối: Wireless</div>
                
                <div className="mt-auto d-flex justify-content-between align-items-center mb-3">
                    <span className="fw-bold text-danger fs-5">
                        {product.price.toLocaleString('vi-VN')} ₫
                    </span>
                </div>

                <div className="mt-auto d-flex gap-2">
                    <button 
                        style={{ ...btnStyle, flex: 1 }}
                        onClick={handleBuyNow}
                    >
                        Mua hàng
                    </button>
                    <button 
                        style={{ ...btnStyle, width: '50px', padding: '12px 0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        onClick={handleAddToCart}
                        title="Thêm vào giỏ hàng"
                    >
                        <i className="bi bi-cart-plus fs-5"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HomeProductCard;
