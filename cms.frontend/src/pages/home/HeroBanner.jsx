import React from 'react';

const HeroBanner = () => {
    const bannerStyle = {
        padding: '120px 0',
        // Thêm hình nền chuột gaming và overlay tối để chữ dễ đọc
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://picsum.photos/1600/800?random=1")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        transition: 'all 0.5s ease'
    };

    const btnStyle = {
        borderRadius: '50px',
        padding: '12px 30px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: '1px'
    };

    return (
        <div className="text-white text-center shadow-sm" style={bannerStyle}>
            <div className="container">
                <h1 className="display-2 fw-bold mb-3" style={{ textShadow: '2px 2px 10px rgba(0,0,0,0.5)' }}>
                    Chiến Binh Gaming 2026
                </h1>
                <p className="lead text-light mb-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    Tốc độ siêu việt, cảm biến chính xác. Làm chủ mọi cuộc chơi với dòng chuột thế hệ mới nhất.
                </p>
                <div className="d-flex justify-content-center gap-3">
                    <a href="/shop" className="btn btn-outline-light btn-lg" style={btnStyle}>
                        Khám phá ngay
                    </a>
                    <a href="#features" className="btn btn-danger btn-lg" style={{ ...btnStyle, border: 'none' }}>
                        Xem công nghệ
                    </a>
                </div>
            </div>
        </div>
    );
};

export default HeroBanner;