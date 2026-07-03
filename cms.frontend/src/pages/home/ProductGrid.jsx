import React, { useState, useEffect } from 'react';
import HomeProductCard from '../../components/HomeProductCard';
import productService from '../../services/productService';

const ProductGrid = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await productService.getFeatured(3); // Lấy 3 sản phẩm có nhiều lượt mua nhất (từ đơn đã thanh toán)
                setProducts(data.items || []);
            } catch (error) {
                console.error("Lỗi khi tải sản phẩm nổi bật:", error);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="py-5" style={{ background: 'linear-gradient(180deg, #dcdde1 0%, var(--dark-bg) 100%)' }}>
            <div className="container">
                {/* Tiêu đề với hiệu ứng trang trí */}
                <div className="text-center mb-5">
                    <h2 className="fw-bold" style={{ color: 'var(--neon-red)', letterSpacing: '0.5px', textShadow: '0 0 10px rgba(211,47,47,0.3)' }}>
                        <i className="bi bi-fire text-warning me-2" style={{ animation: 'pulse 1.5s infinite' }}></i>
                        Sản phẩm Hot / Bán chạy
                    </h2>
                    <div style={{ width: '80px', height: '4px', background: 'linear-gradient(to right, #ff416c, #ff4b2b)', margin: '15px auto', borderRadius: '2px', boxShadow: '0 0 10px rgba(255,65,108,0.5)' }}></div>
                </div>

                {/* Grid hiển thị sản phẩm */}
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-3 g-4 justify-content-center">
                    {products.map((item) => (
                        <div
                            className="col"
                            key={item.id}
                            style={{
                                transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <HomeProductCard product={item} />
                        </div>
                    ))}
                </div>

                {/* Nút xem thêm */}
                <div className="text-center mt-5">
                    <a
                        href="/shop"
                        className="btn px-5 py-2"
                        style={{ borderRadius: '50px', fontWeight: '600', color: '#fff', border: '2px solid rgba(255,255,255,0.2)', background: 'var(--glass-bg-light)', backdropFilter: 'blur(10px)', transition: 'all 0.3s' }}
                        onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = '#fff'; }}
                        onMouseOut={(e) => { e.currentTarget.style.background = 'var(--glass-bg-light)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
                    >
                        Xem tất cả sản phẩm
                    </a>
                </div>
            </div>
        </div>
    );
};
export default ProductGrid;