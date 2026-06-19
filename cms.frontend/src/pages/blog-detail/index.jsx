import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import blogService from '../../services/blogService';

const BlogDetail = () => {
    const { id } = useParams();
    const [post, setPost] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const data = await blogService.getPostDetail(id);
                setPost(data);
            } catch (error) {
                console.error("Lỗi khi tải bài viết:", error);
            }
        };
        fetchPost();
    }, [id]);

    if (!post) return <div className="text-center py-5">Đang tải bài viết...</div>;

    return (
        <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
            <Header />
            <div className="container py-5">
                <article
                    className="bg-white p-4 p-md-5 rounded shadow-sm mx-auto"
                    style={{ maxWidth: '850px', borderTop: '5px solid #dc3545' }}
                >
                    {/* Hình ảnh với hiệu ứng bo góc */}
                    {post.imageUrl && (
                        <img
                            src={post.imageUrl.startsWith('http') ? post.imageUrl : `https://localhost:7130${post.imageUrl}`}
                            className="img-fluid rounded mb-4"
                            style={{ width: '100%', height: '400px', objectFit: 'cover' }}
                            alt={post.title}
                        />
                    )}

                    <h1 className="fw-bold mb-3" style={{ color: '#212529', fontSize: '2.5rem' }}>
                        {post.title}
                    </h1>

                    <div className="d-flex align-items-center mb-4 pb-3" style={{ borderBottom: '1px solid #eee' }}>
                        <span className="badge bg-danger me-2">{post.categoryName || "Tin công nghệ"}</span>
                        <span className="text-muted small">
                            <i className="bi bi-calendar ms-1 me-1"></i>
                            {post.createdDate ? new Date(post.createdDate).toLocaleDateString('vi-VN') : ''}
                        </span>
                    </div>

                    {/* Nội dung bài viết */}
                    <div
                        className="blog-content"
                        style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#444' }}
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                </article>
            </div>
            <Footer />
        </div>
    );
};

export default BlogDetail;