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
        <div style={{ 
            backgroundColor: '#0f0f11',
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            minHeight: '100vh', 
            color: '#fff' 
        }}>
            <Header />
            <div className="container-fluid py-5" style={{ maxWidth: '1400px' }}>
                <ProductInfo product={product} />
            </div>
            <Footer />
        </div>
    );
};

export default ProductDetail;