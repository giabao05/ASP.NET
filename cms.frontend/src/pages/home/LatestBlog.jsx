import React, { useState, useEffect } from 'react';
import HomePostCard from '../../components/HomePostCard';
import blogService from '../../services/blogService';

const LatestBlog = () => {
    const [blogPosts, setBlogPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await blogService.getAllPosts(1, 3);
                setBlogPosts(response.data);
            } catch (error) {
                console.error("Lỗi khi tải tin tức:", error);
            }
        };
        fetchPosts();
    }, []);

    return (
        <div className="py-5" style={{ background: 'var(--dark-bg)' }}>
            <div className="container">
                {/* Tiêu đề với điểm nhấn */}
                <div className="text-center mb-5">
                    <h2 className="fw-bold mb-2" style={{ color: '#fff' }}>Tin tức công nghệ mới nhất</h2>
                    <div style={{ width: '60px', height: '3px', background: 'linear-gradient(90deg, #ff00c8, #002bff)', margin: '0 auto', boxShadow: '0 0 10px #ff00c8' }}></div>
                </div>

                <div className="row g-4 justify-content-center">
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
                            <HomePostCard post={post} />
                        </div>
                    ))}
                </div>

                <div className="text-center mt-5">
                    <a href="/blog" className="btn px-4 py-2" style={{ 
                        borderRadius: '50px', 
                        border: '1px solid rgba(255,255,255,0.2)', 
                        color: '#fff', 
                        background: 'rgba(255,255,255,0.05)',
                        transition: 'all 0.3s'
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = '#fff'; }}
                    onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
                    >
                        Xem tất cả tin tức →
                    </a>
                </div>
            </div>
        </div>
    );
};
export default LatestBlog;