import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const BlogDetail = () => {
    const { id } = useParams();

    return (
        <div className="blog-detail-page">
            <Header />
            <div className="container py-5">
                <h1>Chi tiết bài viết #{id}</h1>
                <hr />
                <div className="content">
                    <p>Nội dung bài viết sẽ được đổ từ API (HTML Raw) vào đây...</p>
                </div>
            </div>
            <Footer />
        </div>
    );
};
export default BlogDetail;