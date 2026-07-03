import React, { useState, useEffect } from 'react';

const HeroBanner = () => {
    const banners = [
        {
            id: 1,
            image: '/assets/images/banner1.png',
            title: 'Khám Phá Sức Mạnh Công Nghệ',
            description: 'Trải nghiệm đỉnh cao với những thiết bị máy tính tân tiến nhất. Nâng tầm không gian làm việc của bạn.',
            link: '/shop'
        },
        {
            id: 2,
            image: '/assets/images/banner2.png',
            title: 'Chiến Binh Gaming 2026',
            description: 'Tốc độ siêu việt, cảm biến chính xác. Làm chủ mọi cuộc chơi với dòng sản phẩm chuột thế hệ mới nhất.',
            link: '/shop'
        },
        {
            id: 3,
            image: '/assets/images/banner3.png',
            title: 'Kết Nối Kỷ Nguyên Số',
            description: 'Đột phá giới hạn với các công nghệ lõi hiện đại. Đưa bạn đến gần hơn với những hệ thống mạnh mẽ của tương lai.',
            link: '/blog'
        }
    ];

    const [activeIndex, setActiveIndex] = useState(0);

    // Tự động trượt sau mỗi 4 giây
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((current) => (current === banners.length - 1 ? 0 : current + 1));
        }, 4000);
        return () => clearInterval(interval);
    }, [banners.length]);

    const handlePrev = (e) => {
        e.stopPropagation();
        setActiveIndex((current) => (current === 0 ? banners.length - 1 : current - 1));
    };

    const handleNext = (e) => {
        e.stopPropagation();
        setActiveIndex((current) => (current === banners.length - 1 ? 0 : current + 1));
    };

    const btnStyle = {
        borderRadius: '50px',
        padding: '12px 40px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        background: 'linear-gradient(45deg, var(--neon-red), #ff4d4d)',
        border: '2px solid rgba(255,255,255,0.4)',
        boxShadow: '0 0 15px var(--neon-red-glow)',
        color: '#fff',
        transition: 'all 0.3s'
    };

    return (
        <div className="position-relative overflow-hidden" style={{ minHeight: '500px' }}>
            {/* Các thanh chỉ dẫn (Indicators) */}
            <div className="position-absolute bottom-0 start-50 translate-middle-x mb-3 d-flex gap-2" style={{ zIndex: 10 }}>
                {banners.map((_, index) => (
                    <button 
                        key={index}
                        onClick={(e) => { e.stopPropagation(); setActiveIndex(index); }}
                        style={{
                            width: '30px', 
                            height: '4px', 
                            backgroundColor: index === activeIndex ? '#fff' : 'rgba(255,255,255,0.5)', 
                            border: 'none', 
                            cursor: 'pointer',
                            transition: 'background-color 0.3s'
                        }}
                    />
                ))}
            </div>

            {/* Khung chứa các Slide */}
            <div className="w-100 h-100">
                {banners.map((banner, index) => (
                    <div 
                        key={banner.id}
                        className="w-100 h-100 position-absolute top-0 start-0"
                        style={{
                            padding: '160px 0',
                            backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url("${banner.image}")`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                            cursor: 'pointer',
                            opacity: index === activeIndex ? 1 : 0,
                            visibility: index === activeIndex ? 'visible' : 'hidden',
                            transition: 'opacity 0.8s ease-in-out, visibility 0.8s ease-in-out',
                            zIndex: index === activeIndex ? 1 : 0
                        }}
                        onClick={() => window.location.href = banner.link}
                    >
                        <div className="container text-white text-center h-100 d-flex flex-column justify-content-center">
                            <h1 className="display-3 fw-bold mb-3" style={{ textShadow: '2px 2px 10px rgba(0,0,0,0.7)' }}>
                                {banner.title}
                            </h1>
                            <p className="lead text-light mb-4" style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.2rem' }}>
                                {banner.description}
                            </p>
                            <div className="d-flex justify-content-center gap-3 mt-4">
                                <button 
                                    onClick={(e) => { e.stopPropagation(); window.location.href = banner.link; }} 
                                    className="btn btn-lg" 
                                    style={btnStyle}
                                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                                >
                                    Khám phá ngay 
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Nút điều hướng Trái/Phải */}
            <button 
                className="position-absolute top-50 start-0 translate-middle-y bg-transparent border-0 p-3" 
                style={{ zIndex: 10, cursor: 'pointer', opacity: 0.8 }}
                onClick={handlePrev}
            >
                <span className="carousel-control-prev-icon" style={{ width: '3rem', height: '3rem' }}></span>
            </button>
            <button 
                className="position-absolute top-50 end-0 translate-middle-y bg-transparent border-0 p-3" 
                style={{ zIndex: 10, cursor: 'pointer', opacity: 0.8 }}
                onClick={handleNext}
            >
                <span className="carousel-control-next-icon" style={{ width: '3rem', height: '3rem' }}></span>
            </button>
        </div>
    );
};

export default HeroBanner;