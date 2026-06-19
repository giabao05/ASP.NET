import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProductInfo from './ProductInfo';
import productService from '../../services/productService';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await productService.getById(id);
                setProduct(data);
            } catch (error) {
                console.error("Lỗi khi tải chi tiết sản phẩm:", error);
            }
        };
        fetchProduct();
    }, [id]);

    if (!product) return <div className="text-center py-5">Đang tải sản phẩm...</div>;

    return (
        <div>
            <Header />
            <div className="container py-5">
                <ProductInfo product={product} />

                {/* Thông số kỹ thuật chi tiết */}
                <div className="mt-5 border-top pt-4">
                    <h4>Thông số kỹ thuật</h4>
                    <table className="table mt-3">
                        <tbody>
                            <tr><th>Danh mục</th><td>{product.categoryProduct?.name || "Chưa phân loại"}</td></tr>
                            <tr><th>Tồn kho</th><td>{product.stockQuantity} sản phẩm</td></tr>
                            {product.description && <tr><th>Mô tả</th><td>{product.description}</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ProductDetail;