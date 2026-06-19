import React, { useState, useEffect } from 'react';
import PostCard from '../../components/PostCard';
import blogService from '../../services/blogService';

const LatestBlog = () => {
    const [blogPosts, setBlogPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await blogService.getAllPosts();
                // Chỉ lấy 3 bài viết mới nhất
                setBlogPosts(data.slice(0, 3));
            } catch (error) {
                console.error("Lỗi khi tải tin tức:", error);
            }
        };
        fetchPosts();
    }, []);

    return (
        <div className="py-5" style={{ backgroundColor: '#fdfdfd' }}>
            <div className="container">
                {/* Tiêu đề với điểm nhấn */}
                <div className="text-center mb-5">
                    <h2 className="fw-bold mb-2" style={{ color: '#212529' }}>Tin tức công nghệ mới nhất</h2>
                    <div style={{ width: '60px', height: '3px', backgroundColor: '#dc3545', margin: '0 auto' }}></div>
                </div>

                <div className="row g-4">
                    {blogPosts.map((post) => (
                        <div
                            className="col-md-4"
                            key={post.id}
                            style={{
                                transition: 'transform 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <PostCard post={post} />
                        </div>
                    ))}
                </div>

                {/* Nút xem thêm */}
                <div className="text-center mt-5">
                    <a href="/blog" className="btn btn-outline-dark px-4 py-2" style={{ borderRadius: '50px' }}>
                        Xem tất cả tin tức →
                    </a>
                </div>
            </div>
        </div>
    );
};
export default LatestBlog;