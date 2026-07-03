import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Header = () => {
    const { user, logout } = useContext(AuthContext);
    const { getCartCount } = useContext(CartContext);
    const cartCount = getCartCount();
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
        } else {
            navigate(`/shop`);
        }
    };

    const [isSearchingImage, setIsSearchingImage] = useState(false);

    const handleImageSearch = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        setIsSearchingImage(true);
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL || 'https://localhost:7130/api'}/Products/search-by-image`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (res.data.success && res.data.product) {
                navigate(`/product/${res.data.product.id}`);
            } else {
                alert(res.data.message || 'Không tìm thấy sản phẩm.');
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Có lỗi xảy ra khi tìm kiếm ảnh.');
        } finally {
            setIsSearchingImage(false);
            e.target.value = null; // Reset
        }
    };

    // Định nghĩa các đối tượng style
    const styles = {
        navbar: { padding: '15px 0', backgroundColor: 'var(--dark-bg)', borderBottom: '1px solid rgba(255,255,255,0.05)' },
        brand: { fontSize: '1.5rem', letterSpacing: '1px', color: 'var(--neon-red)' },
        navLink: { fontWeight: '500', color: '#ccc', margin: '0 10px', transition: 'color 0.3s' },
        authBox: { borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '15px' },
        loginBtn: { borderRadius: '50px', padding: '5px 20px', fontWeight: 'bold' }
    };

    return (
        <nav className="navbar navbar-expand-lg shadow-sm sticky-top" style={styles.navbar}>
            <div className="container">
                <Link className="navbar-brand fw-bold text-danger" to="/" style={styles.brand}>
                    BaoCMS SHOP
                </Link>

                <div className="navbar-nav me-auto">
                    <Link className="nav-link" to="/" style={styles.navLink}>Trang chủ</Link>
                    <Link className="nav-link" to="/shop" style={styles.navLink}>Cửa hàng</Link>
                    <Link className="nav-link" to="/blog" style={styles.navLink}>Tin tức</Link>
                    <Link className="nav-link" to="/contact" style={styles.navLink}>Liên hệ</Link>
                </div>

                {/* Ô tìm kiếm trên Header */}
                <form className="d-flex mx-3 position-relative" onSubmit={handleSearchSubmit} style={{ width: '280px' }}>
                    <div className="input-group input-group-sm">
                        <input 
                            type="text" 
                            className="form-control rounded-start-pill text-white" 
                            placeholder="Tìm kiếm sản phẩm..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRight: 'none', paddingRight: '40px' }}
                        />
                        {/* Nút upload ảnh */}
                        <label className="position-absolute" style={{ right: '40px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, cursor: 'pointer', color: '#ccc' }} title="Tìm kiếm bằng hình ảnh">
                            <input type="file" className="d-none" accept="image/*" onChange={handleImageSearch} disabled={isSearchingImage} />
                            {isSearchingImage ? (
                                <span className="spinner-border spinner-border-sm text-danger" role="status" aria-hidden="true"></span>
                            ) : (
                                <i className="bi bi-camera-fill text-danger fs-6 hover-glow"></i>
                            )}
                        </label>

                        <button 
                            className="btn rounded-end-pill text-white" 
                            type="submit"
                            style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderLeft: 'none' }}
                        >
                            <i className="bi bi-search"></i>
                        </button>
                    </div>
                </form>

                <div className="navbar-nav align-items-center">
                    <Link className="nav-link me-3 d-flex align-items-center" to="/cart" style={styles.navLink}>
                        <div className="position-relative me-2">
                            <i className="bi bi-cart3 fs-5"></i>
                            {cartCount > 0 && (
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                                      style={{ fontSize: '0.65rem', padding: '0.25em 0.5em', marginTop: '2px', marginLeft: '-2px' }}>
                                    {cartCount}
                                </span>
                            )}
                        </div>
                        Giỏ hàng
                    </Link>

                    {user ? (
                        <div className="d-flex align-items-center" style={styles.authBox}>
                            <Link to="/profile" className="text-decoration-none me-3 d-flex align-items-center text-white">
                                {user.avatarUrl ? (
                                    <img 
                                        src={user.avatarUrl.startsWith('http') ? user.avatarUrl : `${process.env.REACT_APP_IMAGE_BASE_URL || 'https://localhost:7130'}${user.avatarUrl}`} 
                                        alt="Avatar" 
                                        className="rounded-circle me-2" 
                                        style={{ width: '32px', height: '32px', objectFit: 'cover' }} 
                                    />
                                ) : (
                                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2" style={{ width: '32px', height: '32px', fontSize: '0.9rem' }}>
                                        {user.fullName ? user.fullName.charAt(0).toUpperCase() : (user.name ? user.name.charAt(0).toUpperCase() : 'U')}
                                    </div>
                                )}
                                <span className="small">Chào, <strong>{user.fullName || user.name}</strong></span>
                            </Link>
                            <button
                                onClick={logout}
                                className="btn btn-outline-danger btn-sm"
                                style={{ borderRadius: '50px', borderColor: 'rgba(255,255,255,0.2)' }}
                            >
                                Đăng xuất
                            </button>
                        </div>
                    ) : (
                        <Link className="btn btn-dark btn-sm" to="/login" style={styles.loginBtn}>
                            Đăng nhập
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Header;