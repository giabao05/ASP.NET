import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const footerStyle = {
        backgroundColor: '#0a0a0c', // Đen sâu hơn để tạo điểm nhấn ở đáy trang
        color: '#adb5bd',
        padding: '60px 0 20px 0',
        marginTop: 'auto',
        borderTop: '1px solid rgba(255,255,255,0.05)'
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
                        <h5 className="text-danger fw-bold mb-3" style={{ letterSpacing: '1px' }}>BaoCMS SHOP</h5>
                        <p className="small text-muted" style={{ lineHeight: '1.8' }}>Chuyên cung cấp các thiết bị Gaming cao cấp, công nghệ đỉnh cao, mang lại trải nghiệm không giới hạn cho mọi game thủ.</p>
                    </div>

                    {/* Cột 2: Đường dẫn nhanh */}
                    <div className="col-md-4 mb-4">
                        <h5 className="text-white mb-3">Hỗ trợ</h5>
                        <Link to="/contact" style={linkStyle}>Liên hệ ngay</Link>
                        <Link to="/faq" style={linkStyle}>Câu hỏi thường gặp</Link>
                        <Link to="/shipping" style={linkStyle}>Chính sách giao hàng</Link>
                        <Link to="/warranty" style={linkStyle}>Chính sách bảo hành</Link>
                    </div>

                    {/* Cột 3: Liên hệ */}
                    <div className="col-md-4 mb-4">
                        <h5 className="text-white mb-3">Thông tin</h5>
                        <p className="small">Hotline: 0987.654.321</p>
                        <p className="small">Email: giabaolesag@gmail.com</p>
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