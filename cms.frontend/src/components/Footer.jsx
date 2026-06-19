import React from 'react';

const Footer = () => {
    const footerStyle = {
        backgroundColor: '#212529',
        color: '#adb5bd',
        padding: '40px 0 20px 0',
        marginTop: 'auto'
    };

    const linkStyle = {
        color: '#adb5bd',
        textDecoration: 'none',
        display: 'block',
        marginBottom: '10px'
    };

    return (
        <footer style={footerStyle}>
            <div className="container">
                <div className="row">
                    {/* Cột 1: Thông tin Shop */}
                    <div className="col-md-4 mb-4">
                        <h5 className="text-white mb-3">BaoCMS SHOP</h5>
                        <p className="small">Chuyên cung cấp các loại chuột Gaming chính hãng, công nghệ đỉnh cao, trải nghiệm game tuyệt vời.</p>
                    </div>

                    {/* Cột 2: Đường dẫn nhanh */}
                    <div className="col-md-4 mb-4">
                        <h5 className="text-white mb-3">Hỗ trợ</h5>
                        <a href="/faq" style={linkStyle}>Câu hỏi thường gặp</a>
                        <a href="/shipping" style={linkStyle}>Chính sách giao hàng</a>
                        <a href="/warranty" style={linkStyle}>Chính sách bảo hành</a>
                    </div>

                    {/* Cột 3: Liên hệ */}
                    <div className="col-md-4 mb-4">
                        <h5 className="text-white mb-3">Liên hệ</h5>
                        <p className="small">Hotline: 0909.xxx.xxx</p>
                        <p className="small">Email: support@shop.com</p>
                        <div className="d-flex gap-3">
                            <i className="bi bi-facebook"></i>
                            <i className="bi bi-instagram"></i>
                            <i className="bi bi-youtube"></i>
                        </div>
                    </div>
                </div>

                <hr style={{ borderColor: '#444' }} />

                <div className="text-center pt-2">
                    <p className="small mb-0">&copy; 2026 BaoCMS. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;