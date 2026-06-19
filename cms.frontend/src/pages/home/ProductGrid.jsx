import React, { useState, useEffect } from 'react';
import ProductCard from '../../components/ProductCard';
import productService from '../../services/productService';

const ProductGrid = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await productService.getAll(1, 8); // Lấy 8 sản phẩm trang 1
                setProducts(data.items || []);
            } catch (error) {
                console.error("Lỗi khi tải sản phẩm nổi bật:", error);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="py-5" style={{ backgroundColor: '#f9f9f9' }}>
            <div className="container">
                {/* Tiêu đề với hiệu ứng trang trí */}
                <div className="text-center mb-5">
                    <h2 className="fw-bold" style={{ color: '#212529', letterSpacing: '0.5px' }}>Sản phẩm nổi bật</h2>
                    <div style={{ width: '50px', height: '4px', backgroundColor: '#dc3545', margin: '15px auto', borderRadius: '2px' }}></div>
                </div>

                {/* Grid hiển thị sản phẩm */}
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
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
                            <ProductCard product={item} />
                        </div>
                    ))}
                </div>

                {/* Nút xem thêm */}
                <div className="text-center mt-5">
                    <a
                        href="/shop"
                        className="btn btn-outline-dark px-5 py-2"
                        style={{ borderRadius: '50px', fontWeight: '600' }}
                    >
                        Xem tất cả sản phẩm
                    </a>
                </div>
            </div>
        </div>
    );
};
export default ProductGrid;