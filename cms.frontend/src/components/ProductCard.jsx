import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const ProductCard = ({ product = {} }) => {
    const { addToCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const imageUrl = product.imageUrl ? (product.imageUrl.startsWith('http') ? product.imageUrl : `${process.env.REACT_APP_IMAGE_BASE_URL || 'https://localhost:7130'}${product.imageUrl}`) : `https://picsum.photos/seed/${product.id || Math.random()}/300/200`;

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
        addToCart(product);
    };

    const cardStyle = {
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '20px',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        height: '100%'
    };

    const imageContainerStyle = {
        background: '#121215',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '220px',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden'
    };

    const btnStyle = {
        background: 'linear-gradient(45deg, var(--neon-red), #ff4d4d)',
        border: 'none',
        borderRadius: '12px',
        color: '#fff',
        padding: '10px',
        fontWeight: 'bold',
        transition: 'all 0.3s ease',
        boxShadow: '0 5px 15px rgba(255,77,77,0.3)'
    };

    return (
        <div 
            style={cardStyle}
            className="transition-hover"
            onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.3)';
            }}
            onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
            }}
        >
            <Link to={`/product/${product.id || 1}`} className="text-decoration-none">
                <div style={imageContainerStyle}>
                    <img
                        src={imageUrl}
                        alt={product.name || "Sản phẩm"}
                        style={{ transition: 'transform 0.3s', objectFit: 'contain', height: '100%', width: '100%', filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.5))' }}
                        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                    />
                </div>
            </Link>
            
            <div className="card-body d-flex flex-column p-3">
                <span className="badge mb-2 align-self-start" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}>
                    {product.brand || product.categoryProduct?.name || "Gaming Gear"}
                </span>
                
                <Link to={`/product/${product.id || 1}`} className="text-decoration-none">
                    <h5 className="card-title h6 mb-2 text-white text-truncate" title={product.name}>
                        {product.name || "Tên sản phẩm"}
                    </h5>
                </Link>

                <p className="small mb-3" style={{ color: '#888' }}>
                    Kết nối: {product.connection || "Wireless"}
                </p>

                <div className="mt-auto pt-2">
                    <p className="fw-bold mb-3" style={{ color: 'var(--neon-red)', fontSize: '1.2rem' }}>
                        {product.price ? product.price.toLocaleString('vi-VN') + ' ₫' : "0 ₫"}
                    </p>
                    
                    <div className="d-flex gap-2">
                        <button 
                            style={{ ...btnStyle, flex: 1 }}
                            onClick={handleBuyNow}
                            onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
                            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                        >
                            Mua hàng
                        </button>
                        <button 
                            style={{ ...btnStyle, width: '45px', padding: '10px 0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            onClick={handleAddToCart}
                            title="Thêm vào giỏ hàng"
                            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                        >
                            <i className="bi bi-cart-plus fs-5"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;