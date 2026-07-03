import React from 'react';
import { Link } from 'react-router-dom';

const PostCard = ({ post = {} }) => {
    // Sử dụng URL picsum tương tự như ProductInfo để đảm bảo luôn có ảnh
    const placeholderImage = "https://picsum.photos/600/400";

    // Hàm xử lý khi ảnh bị lỗi (fallback)
    const handleImageError = (e) => {
        e.target.src = placeholderImage;
    };

    return (
        <div className="card h-100 shadow-sm border-0 transition-hover">
            {/* 1. Khung ảnh cố định */}
            <div className="overflow-hidden" style={{ height: '200px' }}>
                <img
                    // Ưu tiên dùng post.image, nếu rỗng thì dùng placeholder
                    src={post.imageUrl ? (post.imageUrl.startsWith('http') ? post.imageUrl : `${process.env.REACT_APP_IMAGE_BASE_URL || 'https://localhost:7130'}${post.imageUrl}`) : placeholderImage}
                    onError={handleImageError} // Tự động đổi sang ảnh mặc định nếu URL bị hỏng
                    className="card-img-top w-100 h-100"
                    style={{ objectFit: 'cover' }}
                    alt={post.title || "Blog post"}
                />
            </div>

            <div className="card-body">
                {/* 2. Tiêu đề */}
                <h6 className="card-title fw-bold text-truncate" title={post.title}>
                    {post.title || "Tiêu đề bài viết"}
                </h6>

                {/* 3. Đoạn trích dẫn */}
                <p className="card-text small text-muted">
                    {post.excerpt
                        ? (post.excerpt.length > 80 ? post.excerpt.substring(0, 80) + '...' : post.excerpt)
                        : "Đoạn trích dẫn ngắn giới thiệu nội dung bài viết..."}
                </p>

                <Link to={`/blog/${post.id || 1}`} className="text-dark fw-bold text-decoration-none">
                    Đọc tiếp →
                </Link>
            </div>
        </div>
    );
};

export default PostCard;