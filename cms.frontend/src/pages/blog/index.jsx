import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import blogService from '../../services/blogService';

const Blog = () => {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({ totalPages: 1, currentPage: 1 });
    const limit = 4; // Display 1 big and 3 small per page

    useEffect(() => {
        const fetchPosts = async () => {
            setIsLoading(true);
            try {
                const data = await blogService.getAllPosts(page, limit);
                setPosts(data.data || []);
                if (data.totalPages) {
                    setPagination({ totalPages: data.totalPages, currentPage: data.currentPage });
                }
            } catch (error) {
                console.error("Lỗi khi tải bài viết:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchPosts();
    }, [page]);

    const placeholderImage = "https://picsum.photos/600/400";
    const getImageUrl = (url) => {
        if (!url) return placeholderImage;
        return url.startsWith('http') ? url : `${process.env.REACT_APP_IMAGE_BASE_URL || 'https://localhost:7130'}${url}`;
    };

    const handleImageError = (e) => {
        e.target.src = placeholderImage;
    };

    return (
        <div className="blog-page" style={{ background: 'var(--dark-bg)', minHeight: '100vh', color: '#fff' }}>
            <Header />
            
            {/* Breadcrumb section */}
            <div className="py-3 border-bottom" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <div className="container">
                    <small className="text-secondary">
                        <Link to="/" className="text-secondary text-decoration-none hover-glow">Trang chủ</Link> <span className="mx-2">&gt;</span> 
                        <span className="text-secondary">Tin tức</span> <span className="mx-2">&gt;</span> 
                        <span className="text-danger fw-bold">Tin tức công nghệ</span>
                    </small>
                </div>
            </div>

            <div className="container py-5">
                <div className="row">
                    {/* Main News Section */}
                    <div className="col-12 mb-4 mb-lg-0">
                        <h2 className="mb-4 text-white fw-bold border-start border-danger border-4 ps-3">TIN TỨC CÔNG NGHỆ</h2>
                        {isLoading ? (
                            <div className="text-center py-5">
                                <div className="spinner-border text-danger" role="status"></div>
                            </div>
                        ) : posts.length === 0 ? (
                            <div className="text-center py-5 text-secondary">Chưa có bài viết nào.</div>
                        ) : (
                            <>
                                <div className="row">
                                    {/* Big Post (First item) */}
                                    {posts.length > 0 && (
                                        <div className="col-md-6 mb-4 mb-md-0">
                                            <div className="card h-100 border-0" style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '12px', overflow: 'hidden' }}>
                                                <div className="overflow-hidden mb-3">
                                                    <Link to={`/blog/${posts[0].id}`}>
                                                        <img 
                                                            src={getImageUrl(posts[0].imageUrl)} 
                                                            onError={handleImageError}
                                                            alt={posts[0].title}
                                                            className="w-100 rounded" 
                                                            style={{ objectFit: 'cover', height: '260px' }}
                                                        />
                                                    </Link>
                                                </div>
                                                <div className="card-body p-4">
                                                    <div className="mb-2 text-danger small fw-bold">
                                                        [REVIEW] [CÔNG NGHỆ MỚI] [GAMING]
                                                    </div>
                                                    <h4 className="fw-bold mb-3" style={{ fontSize: '1.4rem' }}>
                                                        <Link to={`/blog/${posts[0].id}`} className="text-white text-decoration-none hover-glow">
                                                            {posts[0].title}
                                                        </Link>
                                                    </h4>
                                                    <p className="text-secondary mb-4" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                                                        {posts[0].excerpt || "Đoạn trích dẫn ngắn giới thiệu nội dung bài viết..."}
                                                    </p>
                                                    <Link to={`/blog/${posts[0].id}`} className="btn btn-danger text-white rounded-pill px-4 py-2 fw-bold shadow-sm" style={{ fontSize: '0.9rem' }}>
                                                        Đọc tiếp <i className="bi bi-arrow-right ms-1"></i>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Small Posts (Rest of the items) */}
                                    <div className="col-md-6 d-flex flex-column gap-3">
                                        {posts.slice(1).map(post => (
                                            <div className="card p-2 h-100" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px' }} key={post.id}>
                                                <div className="row g-0 h-100 align-items-center">
                                                    <div className="col-5">
                                                        <Link to={`/blog/${post.id}`}>
                                                            <img 
                                                                src={getImageUrl(post.imageUrl)} 
                                                                onError={handleImageError}
                                                                alt={post.title}
                                                                className="img-fluid w-100" 
                                                                style={{ objectFit: 'cover', height: '140px', borderRadius: '8px' }}
                                                            />
                                                        </Link>
                                                    </div>
                                                    <div className="col-7 ps-3">
                                                        <div className="card-body p-0 d-flex flex-column h-100 justify-content-center">
                                                            <div className="mb-2 text-secondary" style={{ fontSize: '0.75rem' }}>
                                                                <span className="fw-bold text-danger">[CÔNG NGHỆ MỚI]</span> <span className="ms-2"><i className="bi bi-clock"></i> 12/1/23</span>
                                                            </div>
                                                            <h6 className="fw-bold mb-2" style={{ fontSize: '1rem', lineHeight: '1.4' }}>
                                                                <Link to={`/blog/${post.id}`} className="text-white text-decoration-none hover-glow">
                                                                    {post.title}
                                                                </Link>
                                                            </h6>
                                                            <p className="text-secondary mb-3 text-truncate" style={{ fontSize: '0.85rem' }}>
                                                                {post.excerpt || "Đoạn trích dẫn ngắn giới thiệu..."}
                                                            </p>
                                                            <div className="mt-auto">
                                                                <Link to={`/blog/${post.id}`} className="text-danger fw-bold text-decoration-none" style={{ fontSize: '0.85rem' }}>
                                                                    Đọc tiếp <i className="bi bi-arrow-right ms-1"></i>
                                                                </Link>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Pagination matching the image */}
                                {pagination.totalPages > 1 && (
                                    <div className="mt-5 d-flex justify-content-center align-items-center gap-2">
                                        {[...Array(pagination.totalPages)].map((_, idx) => (
                                            <button 
                                                key={idx}
                                                className={`btn ${pagination.currentPage === idx + 1 ? 'btn-danger text-white fw-bold' : 'btn-outline-secondary text-white'}`}
                                                onClick={() => setPage(idx + 1)}
                                                style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                            >
                                                {idx + 1}
                                            </button>
                                        ))}
                                    </div>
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

export default Blog;