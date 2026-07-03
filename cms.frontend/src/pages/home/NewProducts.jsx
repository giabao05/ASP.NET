import React, { useState, useEffect } from 'react';
import HomeProductCard from '../../components/HomeProductCard';
import productService from '../../services/productService';

const NewProducts = () => {
    const [newProducts, setNewProducts] = useState([]);

    useEffect(() => {
        const fetchNewProducts = async () => {
            try {
                // Gọi API lấy 3 sản phẩm mới nhất (trang 1, limit 3)
                const data = await productService.getAll(1, 3);
                setNewProducts(data.items || []);
            } catch (error) {
                console.error("Lỗi khi tải sản phẩm mới:", error);
            }
        };
        fetchNewProducts();
    }, []);

    return (
        <div className="py-5" style={{ background: 'linear-gradient(180deg, #eef2f5 0%, #dcdde1 100%)', borderTop: 'none', borderBottom: 'none' }}>
            <div className="container">
                <div className="d-flex justify-content-between align-items-end mb-4">
                    <div>
                        <span className="badge mb-2 px-3 py-2" style={{ borderRadius: '20px', backgroundColor: 'rgba(211, 47, 47, 0.1)', color: '#d32f2f', border: '1px solid rgba(211, 47, 47, 0.2)' }}>⚡ MỚI RA MẮT</span>
                        <h2 className="fw-bold" style={{ color: '#1a1a2e', letterSpacing: '0.5px', textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
                            Sản phẩm mới nhất
                        </h2>
                    </div>
                    <a href="/shop" className="text-danger fw-bold text-decoration-none">
                        Xem tất cả <i className="bi bi-arrow-right"></i>
                    </a>
                </div>

                <div className="row g-4">
                    {newProducts.map((item) => (
                        <div
                            className="col-12 col-md-4"
                            key={item.id}
                            style={{
                                transition: 'transform 0.3s ease-in-out',
                            }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <HomeProductCard product={item} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NewProducts;
