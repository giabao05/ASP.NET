import React, { useState, useEffect } from 'react';
import axiosClient from '../../api/axiosClient';

const CategoryMenu = () => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await axiosClient.get('/CategoryProducts');
                setCategories(data);
            } catch (error) {
                console.error("Lỗi khi tải danh mục:", error);
            }
        };
        fetchCategories();
    }, []);

    // Định nghĩa phong cách CSS
    const styles = {
        container: {
            backgroundColor: '#ffffff',
            padding: '30px 0',
            borderBottom: '1px solid #eee'
        },
        button: {
            borderRadius: '50px',
            padding: '10px 25px',
            fontWeight: '600',
            transition: 'all 0.3s ease',
            border: '2px solid #333'
        }
    };

    // Icon mặc định cho các danh mục
    const icons = ['controller', 'mouse2', 'keyboard', 'headset', 'laptop', 'display', 'gpu-card', 'usb-drive'];

    return (
        <div style={styles.container}>
            <div className="container">
                <h5 className="mb-4 fw-bold text-uppercase" style={{ letterSpacing: '1px' }}>
                    Khám phá danh mục
                </h5>
                <div className="d-flex justify-content-center flex-wrap gap-3">
                    {categories.map((item, index) => (
                        <a
                            key={item.id}
                            href={`/shop?cat=${item.id}`}
                            className="btn btn-outline-dark"
                            style={styles.button}
                            onMouseOver={(e) => {
                                e.currentTarget.style.backgroundColor = '#333';
                                e.currentTarget.style.color = '#fff';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                                e.currentTarget.style.color = '#333';
                            }}
                        >
                            <i className={`bi bi-${icons[index % icons.length]} me-2`}></i> {item.name}
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CategoryMenu;