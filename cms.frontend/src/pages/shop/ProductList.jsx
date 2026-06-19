import React from 'react';
import ProductCard from '../../components/ProductCard';

const ProductList = ({ products }) => {
    // Nếu danh sách rỗng, hiển thị thông báo thân thiện
    if (!products || products.length === 0) {
        return (
            <div className="text-center py-5">
                <p className="text-muted">Không tìm thấy sản phẩm nào phù hợp.</p>
            </div>
        );
    }

    return (
        <div className="container py-4">
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
                {products.map((item) => (
                    <div
                        className="col"
                        key={item.id}
                        style={{
                            transition: 'transform 0.3s ease',
                        }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        <ProductCard product={item} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;