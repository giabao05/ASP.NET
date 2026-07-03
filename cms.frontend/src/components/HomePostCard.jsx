import React from 'react';
import { Link } from 'react-router-dom';

const HomePostCard = ({ post = {} }) => {
    const placeholderImage = "https://picsum.photos/600/400";
    
    const handleImageError = (e) => {
        e.target.src = placeholderImage;
    };

    const cardStyle = {
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '20px',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
    };

    const imageStyle = {
        width: '100%',
        height: '200px',
        objectFit: 'cover',
        borderBottom: '1px solid rgba(255,255,255,0.05)'
    };

    return (
        <div style={cardStyle}>
            <div className="overflow-hidden position-relative">
                <img
                    src={post.imageUrl ? (post.imageUrl.startsWith('http') ? post.imageUrl : `${process.env.REACT_APP_IMAGE_BASE_URL || 'https://localhost:7130'}${post.imageUrl}`) : placeholderImage}
                    onError={handleImageError}
                    style={imageStyle}
                    alt={post.title || "Blog post"}
                />
                <div className="position-absolute top-0 start-0 m-3">
                    <span className="badge bg-danger">Tin tức</span>
                </div>
            </div>

            <div className="p-4 d-flex flex-column flex-grow-1">
                <h5 className="fw-bold text-white mb-3" style={{ lineHeight: '1.4' }}>
                    {post.title || "Tiêu đề bài viết"}
                </h5>

                <p className="text-light small mb-4" style={{ opacity: 0.7 }}>
                    {post.excerpt
                        ? (post.excerpt.length > 80 ? post.excerpt.substring(0, 80) + '...' : post.excerpt)
                        : "Đoạn trích dẫn ngắn giới thiệu nội dung bài viết..."}
                </p>

                <div className="mt-auto">
                    <Link to={`/blog/${post.id || 1}`} className="text-decoration-none">
                        <button className="btn w-100" style={{ 
                            background: 'transparent',
                            border: '1px solid var(--neon-red)',
                            color: 'var(--neon-red)',
                            borderRadius: '50px',
                            fontWeight: 'bold',
                            transition: 'all 0.3s'
                        }}
                        onMouseOver={(e) => { e.currentTarget.style.background = 'var(--neon-red)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.boxShadow = '0 0 10px var(--neon-red-glow)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--neon-red)'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                            Đọc tiếp →
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HomePostCard;
