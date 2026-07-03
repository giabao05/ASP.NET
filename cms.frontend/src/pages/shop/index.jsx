import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ShopSidebar from './ShopSidebar';
import productService from '../../services/productService';
import ProductList from './ProductList';
import ShopHeader from './ShopHeader';
import LoadingOrEmpty from './LoadingOrEmpty';
import axios from 'axios';

import { useLocation, useNavigate } from 'react-router-dom';

const Shop = () => {
    const location = useLocation();
    const navigate = useNavigate();
    
    // Đọc tham số search từ URL nếu có
    const initialSearch = new URLSearchParams(location.search).get('search') || '';

    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState(initialSearch);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({ totalPages: 1, currentPage: 1 });
    const limit = 8; // Số sản phẩm trên 1 trang
    const [isSearchingImage, setIsSearchingImage] = useState(false);

    // Đồng bộ searchTerm với tham số search trên URL (rất quan trọng khi tìm kiếm từ Header lúc đang ở trang Shop)
    useEffect(() => {
        const queryParamSearch = new URLSearchParams(location.search).get('search') || '';
        if (queryParamSearch !== searchTerm) {
            setSearchTerm(queryParamSearch);
        }
    }, [location.search]);

    // Giữ lại state filters để giao diện ShopSidebar không bị lỗi
    const [filters, setFilters] = useState({
        categories: [],
        minPrice: null,
        maxPrice: null
    });

    // Thêm trigger để nút "Áp dụng giá" trong sidebar hoạt động (nếu cần)
    const [applyFilterTrigger, setApplyFilterTrigger] = useState(0);

    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);
            try {
                // Gọi API với tham số page, limit, search, minPrice, maxPrice
                const data = await productService.getAll(page, limit, searchTerm, filters.minPrice, filters.maxPrice);
                setProducts(data.items || []);
                if (data.pagination) {
                    setPagination(data.pagination);
                }
            } catch (error) {
                console.error("Lỗi khi gọi API sản phẩm:", error);
            } finally {
                setIsLoading(false);
            }
        };
        
        // Gọi API với delay nhỏ khi user đang gõ (Debounce)
        const delayDebounceFn = setTimeout(() => {
            fetchProducts();
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [page, searchTerm, filters.minPrice, filters.maxPrice, applyFilterTrigger]);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        setPage(1); // Reset về trang 1 khi tìm kiếm
        
        // Cập nhật lại URL mà không cần load lại trang
        if (e.target.value.trim()) {
            navigate(`/shop?search=${encodeURIComponent(e.target.value)}`, { replace: true });
        } else {
            navigate(`/shop`, { replace: true });
        }
    };

    const handleImageSearch = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        setIsSearchingImage(true);
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL || 'https://localhost:7130/api'}/Products/search-by-image`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (res.data.success && res.data.product) {
                navigate(`/product/${res.data.product.id}`);
            } else {
                alert(res.data.message || 'Không tìm thấy sản phẩm.');
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Có lỗi xảy ra khi tìm kiếm ảnh.');
        } finally {
            setIsSearchingImage(false);
            e.target.value = null; // Reset
        }
    };

    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            // Đã lọc giá từ server nên không cần lọc giá local nữa
            
            // Lọc theo danh mục (category) từ local (vì API getAll chưa hỗ trợ category)
            if (filters.categories && filters.categories.length > 0) {
                // Nếu sản phẩm không có danh mục hoặc ID danh mục của nó không nằm trong danh sách đã chọn
                if (!p.categoryProduct || !filters.categories.includes(p.categoryProduct.id)) {
                    return false;
                }
            }

            return true;
        });
    }, [products, filters]);

    return (
        <div className="shop-page" style={{ background: 'var(--dark-bg)', minHeight: '100vh', color: '#fff' }}>
            <Header />
            <div className="container py-5">
                <div className="row">
                    <div className="col-lg-3">
                        <ShopSidebar filters={filters} setFilters={setFilters} />
                    </div>

                    <div className="col-lg-9">
                        <div className="mb-4 position-relative">
                            <style>{`
                                .custom-search-input::placeholder {
                                    color: #bbb !important;
                                    opacity: 1;
                                }
                            `}</style>
                            <input
                                type="text"
                                className="form-control form-control-lg shadow-sm text-white custom-search-input"
                                style={{ 
                                    background: 'rgba(255,255,255,0.05)', 
                                    border: '1px solid rgba(255,255,255,0.2)', 
                                    borderRadius: '12px',
                                    paddingRight: '60px'
                                }}
                                placeholder="🔍 Nhập tên hoặc mô tả để tìm kiếm sản phẩm từ server..."
                                value={searchTerm}
                                onChange={handleSearch}
                            />
                            
                            {/* Nút upload ảnh bên trong thanh search của trang Shop */}
                            <label className="position-absolute" style={{ right: '20px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, cursor: 'pointer', color: '#ccc' }} title="Tìm kiếm bằng hình ảnh">
                                <input type="file" className="d-none" accept="image/*" onChange={handleImageSearch} disabled={isSearchingImage} />
                                {isSearchingImage ? (
                                    <span className="spinner-border spinner-border-sm text-danger" role="status" aria-hidden="true"></span>
                                ) : (
                                    <i className="bi bi-camera-fill text-danger fs-5 hover-glow"></i>
                                )}
                            </label>
                        </div>

                        {isLoading ? (
                            <LoadingOrEmpty isLoading={true} />
                        ) : filteredProducts.length === 0 ? (
                            <div className="text-center py-5">
                                <div className="mb-4">
                                    <i className="bi bi-search text-muted" style={{ fontSize: '4rem', opacity: '0.5' }}></i>
                                </div>
                                <h5 className="text-secondary fw-normal mb-3">
                                    Không tìm thấy sản phẩm nào phù hợp với tiêu chí của bạn
                                </h5>
                                <button className="btn btn-outline-light mt-3 px-4 rounded-pill" onClick={() => { setSearchTerm(''); navigate('/shop'); setPage(1); setFilters({ categories: [], minPrice: null, maxPrice: null }); }}>
                                    <i className="bi bi-arrow-counterclockwise me-2"></i> Xóa tìm kiếm và bộ lọc
                                </button>
                            </div>
                        ) : (
                            <>
                                <ProductList products={filteredProducts} />
                                
                                {/* Giao diện Phân trang (Pagination) */}
                                {pagination.totalPages > 1 && (
                                    <nav className="mt-5 d-flex justify-content-center">
                                        <ul className="pagination">
                                            <li className={`page-item ${pagination.currentPage === 1 ? 'disabled' : ''}`}>
                                                <button className="page-link text-white" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }} onClick={() => setPage(page - 1)}>Trước</button>
                                            </li>
                                            
                                            {[...Array(pagination.totalPages)].map((_, idx) => (
                                                <li key={idx} className={`page-item ${pagination.currentPage === idx + 1 ? 'active' : ''}`}>
                                                    <button 
                                                        className="page-link text-white" 
                                                        style={{ 
                                                            background: pagination.currentPage === idx + 1 ? 'var(--neon-red)' : 'rgba(255,255,255,0.1)', 
                                                            border: '1px solid rgba(255,255,255,0.2)' 
                                                        }} 
                                                        onClick={() => setPage(idx + 1)}
                                                    >
                                                        {idx + 1}
                                                    </button>
                                                </li>
                                            ))}

                                            <li className={`page-item ${pagination.currentPage === pagination.totalPages ? 'disabled' : ''}`}>
                                                <button className="page-link text-white" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }} onClick={() => setPage(page + 1)}>Sau</button>
                                            </li>
                                        </ul>
                                    </nav>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Shop;