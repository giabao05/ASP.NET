import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ShopSidebar from './ShopSidebar';
import productService from '../../services/productService';
import ProductList from './ProductList';
import ShopHeader from './ShopHeader';
import LoadingOrEmpty from './LoadingOrEmpty';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({ totalPages: 1, currentPage: 1 });
    const limit = 8; // Số sản phẩm trên 1 trang

    // Giữ lại state filters để giao diện ShopSidebar không bị lỗi (dù chưa xử lý ở Backend)
    const [filters, setFilters] = useState({
        connections: [],
        brands: [],
        price: 5000000
    });

    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);
            try {
                // Gọi API với tham số page, limit, search
                const data = await productService.getAll(page, limit, searchTerm);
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
    }, [page, searchTerm]);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        setPage(1); // Reset về trang 1 khi tìm kiếm
    };

    return (
        <div className="shop-page">
            <Header />
            <div className="container py-5">
                <div className="row">
                    <div className="col-lg-3">
                        <ShopSidebar filters={filters} setFilters={setFilters} />
                    </div>

                    <div className="col-lg-9">
                        <div className="mb-4">
                            <input
                                type="text"
                                className="form-control form-control-lg shadow-sm"
                                placeholder="🔍 Nhập tên hoặc mô tả để tìm kiếm sản phẩm từ server..."
                                value={searchTerm}
                                onChange={handleSearch}
                            />
                        </div>

                        {isLoading ? (
                            <LoadingOrEmpty isLoading={true} />
                        ) : products.length === 0 ? (
                            <div className="text-center py-5">
                                <h5>Không tìm thấy sản phẩm phù hợp.</h5>
                                <button className="btn btn-outline-primary mt-3" onClick={() => { setSearchTerm(''); setPage(1); }}>
                                    Xóa tìm kiếm và tải lại
                                </button>
                            </div>
                        ) : (
                            <>
                                <ProductList products={products} />
                                
                                {/* Giao diện Phân trang (Pagination) */}
                                {pagination.totalPages > 1 && (
                                    <nav className="mt-4 d-flex justify-content-center">
                                        <ul className="pagination">
                                            <li className={`page-item ${pagination.currentPage === 1 ? 'disabled' : ''}`}>
                                                <button className="page-link" onClick={() => setPage(page - 1)}>Trước</button>
                                            </li>
                                            
                                            {[...Array(pagination.totalPages)].map((_, idx) => (
                                                <li key={idx} className={`page-item ${pagination.currentPage === idx + 1 ? 'active' : ''}`}>
                                                    <button className="page-link" onClick={() => setPage(idx + 1)}>
                                                        {idx + 1}
                                                    </button>
                                                </li>
                                            ))}

                                            <li className={`page-item ${pagination.currentPage === pagination.totalPages ? 'disabled' : ''}`}>
                                                <button className="page-link" onClick={() => setPage(page + 1)}>Sau</button>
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