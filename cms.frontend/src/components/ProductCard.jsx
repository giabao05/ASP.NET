import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const ProductCard = ({ product = {} }) => {
    const { addToCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate(); // Hook để điều hướng

    const imageUrl = product.imageUrl ? (product.imageUrl.startsWith('http') ? product.imageUrl : `https://localhost:7130${product.imageUrl}`) : `https://picsum.photos/seed/${product.id || Math.random()}/300/200`;

    const handleBuyNow = (e) => {
        e.preventDefault();
        addToCart(product);
        if (!user) {
            alert("Bạn cần đăng nhập để tiến hành thanh toán!");
            navigate('/login');
        } else {
            navigate('/checkout'); // Chuyển sang trang thanh toán
        }
    };

    // Hàm xử lý "Thêm vào giỏ" (vào giỏ hàng)
    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
        navigate('/cart'); // <--- ĐÃ THÊM: Tự động chuyển sang trang giỏ hàng
    };

    return (
        <div className="card h-100 shadow-sm border-0 transition-hover">
            <div className="overflow-hidden">
                <img
                    src={imageUrl}
                    className="card-img-top p-3"
                    alt={product.name || "Sản phẩm"}
                    style={{ transition: 'transform 0.3s', objectFit: 'cover', height: '200px' }}
                />
            </div>
            <div className="card-body d-flex flex-column">
                <span className="badge bg-dark mb-2 align-self-start">
                    {product.brand || "Gaming Gear"}
                </span>
                <h5 className="card-title h6 mb-2 text-truncate" title={product.name}>
                    {product.name || "Tên sản phẩm"}
                </h5>
                <p className="text-muted small mb-1">
                    Kết nối: {product.connection || "Wireless"}
                </p>

                <div className="mt-auto pt-2">
                    <p className="text-danger fw-bold mb-2">
                        {product.price ? product.price.toLocaleString('vi-VN') + ' ₫' : "0 ₫"}
                    </p>
                    <div className="d-grid gap-2">
                        <Link to={`/product/${product.id || 1}`} className="btn btn-outline-dark btn-sm">
                            Xem chi tiết
                        </Link>

                        {/* Nút Thêm vào giỏ */}
                        <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={handleAddToCart}
                        >
                            Thêm vào giỏ
                        </button>

                        {/* Nút Mua ngay */}
                        <button
                            className="btn btn-danger btn-sm"
                            onClick={handleBuyNow}
                        >
                            Mua ngay
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;