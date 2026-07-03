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

    const styles = {
        container: {
            background: 'linear-gradient(180deg, #dcdde1 0%, #eef2f5 100%)',
            padding: '100px 0 50px 0',
            position: 'relative'
        },
        slantedBg: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '250px',
            background: 'var(--dark-surface)',
            clipPath: 'polygon(0 0, 100% 0, 100% 30%, 0 100%)',
            zIndex: 1
        },
        blockWrapper: {
            textDecoration: 'none',
            color: '#333',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '180px',
            transition: 'transform 0.3s ease',
            cursor: 'pointer',
            padding: '20px 10px',
            position: 'relative'
        },
        circle: {
            width: '140px',
            height: '90px',
            borderRadius: '20px',
            background: 'var(--glass-bg-light)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            marginBottom: '15px',
            transition: 'all 0.3s ease',
            border: '2px solid rgba(255,255,255,0.8)',
            position: 'relative',
            zIndex: 2
        },
        image: {
            width: '80%',
            height: '80%',
            objectFit: 'contain',
            filter: 'drop-shadow(0 10px 10px rgba(0,0,0,0.3))'
        },
        icon: {
            fontSize: '2.5rem',
            color: '#333'
        },
        name: {
            fontWeight: '600',
            fontSize: '1rem',
            textAlign: 'center',
            margin: 0,
            transition: 'color 0.3s',
            position: 'relative',
            zIndex: 2
        }
    };

    // Hàm lấy icon dự phòng dựa theo tên (nếu không có ảnh)
    const getFallbackIcon = (name) => {
        const lowerName = name.toLowerCase();
        if (lowerName.includes('chuột') || lowerName.includes('mouse')) return 'bi-mouse2';
        if (lowerName.includes('phím') || lowerName.includes('keyboard')) return 'bi-keyboard';
        if (lowerName.includes('tai nghe') || lowerName.includes('headphone')) return 'bi-headset';
        if (lowerName.includes('màn hình') || lowerName.includes('monitor')) return 'bi-display';
        if (lowerName.includes('laptop')) return 'bi-laptop';
        if (lowerName.includes('vga') || lowerName.includes('card')) return 'bi-gpu-card';
        return 'bi-box-seam';
    };

    return (
        <div style={styles.container}>
            {/* Dải nền cắt xéo */}
            <div style={styles.slantedBg}></div>
            
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <div className="text-center mb-5">
                    <h2 className="fw-bold text-uppercase" style={{ color: '#fff', letterSpacing: '1px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                        <i className="bi bi-grid-3x3-gap-fill me-2" style={{ color: '#7a00ff' }}></i> Khám phá danh mục
                    </h2>
                    <div style={{ width: '60px', height: '4px', background: 'linear-gradient(90deg, #7a00ff, #00ffd5)', margin: '15px auto', borderRadius: '2px' }}></div>
                </div>
                
                <div className="d-flex justify-content-center flex-wrap gap-4">
                    {categories.map((item, idx) => (
                        <a
                            key={item.id}
                            href={`/shop?cat=${item.id}`}
                            className="category-card"
                            style={styles.blockWrapper}
                            onMouseOver={(e) => {
                                e.currentTarget.style.transform = 'translateY(-10px)';
                                // Hiệu ứng viền phát sáng RGB
                                const circle = e.currentTarget.querySelector('.cat-circle');
                                circle.style.border = '2px solid transparent';
                                circle.style.background = 'linear-gradient(var(--glass-bg-light), var(--glass-bg-light)) padding-box, var(--rgb-glow) border-box';
                                circle.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.5)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                const circle = e.currentTarget.querySelector('.cat-circle');
                                circle.style.border = '2px solid rgba(255,255,255,0.8)';
                                circle.style.background = 'var(--glass-bg-light)';
                                circle.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
                            }}
                        >
                            <div className="cat-circle" style={styles.circle}>
                                {item.imageUrl ? (
                                    <img src={`${process.env.REACT_APP_IMAGE_BASE_URL || 'https://localhost:7130'}${item.imageUrl}`} alt={item.name} style={styles.image} />
                                ) : (
                                    <i className={`bi ${getFallbackIcon(item.name)}`} style={styles.icon}></i>
                                )}
                            </div>
                            <h6 className="cat-name" style={styles.name}>{item.name}</h6>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CategoryMenu;