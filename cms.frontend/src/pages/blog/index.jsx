import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import BlogSidebar from './BlogSidebar';
import PostCard from '../../components/PostCard';
import blogService from '../../services/blogService';

const Blog = () => {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await blogService.getAllPosts();
                setPosts(data);
            } catch (error) {
                console.error("Lỗi khi tải bài viết:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchPosts();
    }, []);

    return (
        <div className="blog-page">
            <Header />
            <div className="container py-5">
                <div className="row">
                    <div className="col-md-8">
                        <h2 className="mb-4">Tin tức công nghệ</h2>
                        {isLoading ? (
                            <div className="text-center py-5">Đang tải bài viết...</div>
                        ) : posts.length === 0 ? (
                            <div className="text-center py-5 text-muted">Chưa có bài viết nào.</div>
                        ) : (
                            <div className="row">
                                {posts.map(post => (
                                    <div className="col-md-6 mb-4" key={post.id}>
                                        <PostCard post={post} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="col-md-4">
                        <BlogSidebar />
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};
export default Blog;