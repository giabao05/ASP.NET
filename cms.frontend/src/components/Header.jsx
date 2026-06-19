import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Header = () => {
    const { user, logout } = useContext(AuthContext);
    const { getCartCount } = useContext(CartContext);
    const cartCount = getCartCount();

    // Định nghĩa các đối tượng style
    const styles = {
        navbar: { padding: '15px 0', backgroundColor: '#fff' },
        brand: { fontSize: '1.5rem', letterSpacing: '1px' },
        navLink: { fontWeight: '500', color: '#333', margin: '0 10px' },
        authBox: { borderLeft: '1px solid #ddd', paddingLeft: '15px' },
        loginBtn: { borderRadius: '50px', padding: '5px 20px', fontWeight: 'bold' }
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light shadow-sm sticky-top" style={styles.navbar}>
            <div className="container">
                <Link className="navbar-brand fw-bold text-danger" to="/" style={styles.brand}>
                    BaoCMS SHOP
                </Link>

                <div className="navbar-nav me-auto">
                    <Link className="nav-link" to="/" style={styles.navLink}>Trang chủ</Link>
                    <Link className="nav-link" to="/shop" style={styles.navLink}>Cửa hàng</Link>
                    <Link className="nav-link" to="/blog" style={styles.navLink}>Tin tức</Link>
                </div>

                <div className="navbar-nav align-items-center">
                    <Link className="nav-link me-3 position-relative" to="/cart" style={styles.navLink}>
                        🛒 Giỏ hàng
                        {cartCount > 0 && (
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                                  style={{ fontSize: '0.7rem' }}>
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div className="d-flex align-items-center" style={styles.authBox}>
                            <span className="me-3 text-muted small">Chào, <strong>{user.name}</strong></span>
                            <button
                                onClick={logout}
                                className="btn btn-outline-danger btn-sm"
                                style={{ borderRadius: '50px' }}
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