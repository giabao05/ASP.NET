import React from 'react';
import { Link } from 'react-router-dom';

const BlogSidebar = () => {
    const categories = [
        { name: "Chuột Gaming", path: "/blog/category/gaming-mouse" },
        { name: "Chuột Văn Phòng", path: "/blog/category/office-mouse" },
        { name: "Hướng dẫn chọn chuột", path: "/blog/category/guides" },
        { name: "So sánh & Đánh giá", path: "/blog/category/reviews" },
        { name: "Mẹo vệ sinh chuột", path: "/blog/category/tips" }
    ];

    return (
        <div className="card p-3 shadow-sm border-0">
            <h5 className="mb-3 fw-bold">Danh mục</h5>
            <ul className="list-unstyled">
                {categories.map((cat, index) => (
                    <li key={index} className="mb-2">
                        <Link
                            to={cat.path}
                            className="text-decoration-none text-dark d-block p-2 rounded transition-hover"
                            style={{ transition: 'background 0.3s' }}
                        >
                            {cat.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default BlogSidebar;