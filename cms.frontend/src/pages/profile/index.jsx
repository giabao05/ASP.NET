import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const Profile = () => {
    const { user, logout, updateUser } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState('dashboard');
    const username = user?.username || user?.email;

    const [fullName, setFullName] = useState(user?.fullName || user?.name || '');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [avatarUrl, setAvatarUrl] = useState('');
    const [passwords, setPasswords] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
    
    const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });
    const [passwordMsg, setPasswordMsg] = useState({ type: '', text: '' });
    
    const [orderFilter, setOrderFilter] = useState('all');
    const [expandedOrder, setExpandedOrder] = useState(null);

    const filteredOrders = orders.filter(order => {
        if (orderFilter === 'all') return true;
        if (orderFilter === 'pending') return order.status === 0;
        if (orderFilter === 'completed') return order.status === 3;
        if (orderFilter === 'cancelled') return order.status === 4;
        return true;
    });

    useEffect(() => {
        if (!user || !username) {
            navigate('/login');
            return;
        }

        const fetchProfile = async () => {
            try {
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/Users/my-profile?username=${username}`);
                setFullName(res.data.fullName || '');
                setPhone(res.data.phone || '');
                setAddress(res.data.address || '');
                if (res.data.avatarUrl) {
                    setAvatarUrl(`${process.env.REACT_APP_IMAGE_BASE_URL || 'https://localhost:7130'}${res.data.avatarUrl}`);
                    if (user.avatarUrl !== res.data.avatarUrl) {
                        updateUser({ avatarUrl: res.data.avatarUrl });
                    }
                }
            } catch (error) {
                console.error('Lỗi khi lấy thông tin hồ sơ:', error);
            }
        };

        const fetchMyOrders = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_URL}/Orders/my-orders?email=${username}`);
                setOrders(response.data);
            } catch (error) {
                console.error('Lỗi khi tải lịch sử đơn hàng:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
        fetchMyOrders();
    }, [user, navigate, username]);

    if (!user) return null;

    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 0).length;
    const completedOrders = orders.filter(o => o.status === 3).length;
    const totalSpent = orders.filter(o => o.status === 3 || o.status === 1 || o.status === 2).reduce((sum, order) => {
        return sum + (order.orderDetails?.reduce((s, item) => s + (item.quantity * item.unitPrice), 0) || 0);
    }, 0);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.put(`${process.env.REACT_APP_API_URL}/Users/update-profile`, {
                username: username,
                fullName: fullName,
                phone: phone,
                address: address
            });
            
            setProfileMsg({ type: 'success', text: 'Cập nhật thông tin thành công!' });
            updateUser({ fullName: fullName, username: username });
            setTimeout(() => setProfileMsg({ type: '', text: '' }), 4000);
        } catch (error) {
            setProfileMsg({ type: 'danger', text: error.response?.data?.message || 'Có lỗi xảy ra.' });
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        if (passwords.newPassword !== passwords.confirmPassword) {
            setPasswordMsg({ type: 'danger', text: 'Mật khẩu xác nhận không khớp!' });
            return;
        }

        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}/Users/change-password`, {
                username: username,
                oldPassword: passwords.oldPassword,
                newPassword: passwords.newPassword
            });
            
            setPasswordMsg({ type: 'success', text: 'Đổi mật khẩu thành công!' });
            setPasswords({ oldPassword: '', newPassword: '', confirmPassword: '' });
            setTimeout(() => setPasswordMsg({ type: '', text: '' }), 4000);
        } catch (error) {
            setPasswordMsg({ type: 'danger', text: error.response?.data?.message || 'Có lỗi xảy ra.' });
        }
    };

    const handleAvatarChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('username', username);
        formData.append('avatar', file);

        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL}/Users/upload-avatar`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            const newAvatar = res.data.avatarUrl;
            setAvatarUrl(`${process.env.REACT_APP_IMAGE_BASE_URL || 'https://localhost:7130'}${newAvatar}`);
            updateUser({ avatarUrl: newAvatar });
            alert('Cập nhật ảnh đại diện thành công!');
        } catch (error) {
            alert(error.response?.data?.message || 'Có lỗi xảy ra khi tải ảnh.');
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 0: return <span className="badge rounded-pill bg-warning text-dark px-2 py-1" style={{ fontSize: '0.7rem' }}>Chờ duyệt</span>;
            case 1: return <span className="badge rounded-pill bg-info text-dark px-2 py-1" style={{ fontSize: '0.7rem' }}>Đã thanh toán</span>;
            case 2: return <span className="badge rounded-pill bg-primary px-2 py-1" style={{ fontSize: '0.7rem' }}>Đang giao</span>;
            case 3: return <span className="badge rounded-pill bg-success px-2 py-1" style={{ fontSize: '0.7rem' }}>Hoàn thành</span>;
            case 4: return <span className="badge rounded-pill bg-danger px-2 py-1" style={{ fontSize: '0.7rem' }}>Đã hủy</span>;
            case 5: return <span className="badge rounded-pill bg-secondary px-2 py-1" style={{ fontSize: '0.7rem' }}>Chờ thanh toán VNPay</span>;
            default: return <span className="badge rounded-pill bg-secondary px-2 py-1" style={{ fontSize: '0.7rem' }}>Không rõ</span>;
        }
    };

    return (
        <div style={{ backgroundColor: '#0a0a0a', minHeight: '100vh', color: '#f0f0f0', paddingBottom: '50px', fontFamily: "'Inter', sans-serif" }}>
            <style>
                {`
                .accordion-button::after {
                    filter: invert(1);
                }
                .accordion-button:not(.collapsed)::after {
                    filter: invert(1);
                }
                `}
            </style>
            <Header />
            
            {/* Header Banner */}
            <div className="pt-5 pb-4 mb-5" style={{ backgroundColor: '#0a0a0a', borderBottom: '1px solid #1a1a1a' }}>
                <div className="container d-flex justify-content-center">
                    <div className="d-flex align-items-center" style={{ gap: '20px' }}>
                        <div className="position-relative">
                            <label style={{ cursor: 'pointer' }} title="Thay đổi ảnh đại diện">
                                <input type="file" className="d-none" accept="image/*" onChange={handleAvatarChange} />
                                <div className="rounded-circle d-flex align-items-center justify-content-center text-white position-relative avatar-container" 
                                     style={{ 
                                         width: '90px', 
                                         height: '90px', 
                                         fontSize: '2.5rem', 
                                         fontWeight: 'bold',
                                         backgroundColor: '#333',
                                         border: '2px solid #b8860b',
                                         boxShadow: '0 0 20px rgba(184, 134, 11, 0.3)'
                                     }}
                                     onMouseEnter={(e) => e.currentTarget.querySelector('.camera-overlay').style.opacity = '1'}
                                     onMouseLeave={(e) => e.currentTarget.querySelector('.camera-overlay').style.opacity = '0'}
                                >
                                    {avatarUrl ? (
                                        <img src={avatarUrl} alt="Avatar" className="w-100 h-100 object-fit-cover rounded-circle" />
                                    ) : (
                                        (fullName || user?.name) ? (fullName || user?.name).charAt(0).toUpperCase() : 'U'
                                    )}
                                    <div className="camera-overlay position-absolute w-100 h-100 d-flex align-items-center justify-content-center rounded-circle" style={{ top: 0, left: 0, opacity: 0, backgroundColor: 'rgba(0,0,0,0.6)', transition: 'opacity 0.3s ease' }}>
                                        <i className="bi bi-camera text-white fs-4"></i>
                                    </div>
                                </div>
                            </label>
                            <span className="position-absolute bottom-0 end-0 p-1 bg-success border border-dark rounded-circle" style={{ right: '5px', bottom: '5px', width: '15px', height: '15px' }}></span>
                        </div>
                        <div>
                            <h3 className="fw-bold mb-1 text-white">{fullName || user?.name || 'Thành viên'}</h3>
                            <p className="mb-2" style={{ fontSize: '0.95rem', color: '#ccc' }}><i className="bi bi-envelope me-2 text-info"></i>{username}</p>
                            <span className="badge px-3 py-1 rounded-pill" style={{ backgroundColor: '#2a2010', color: '#ffd700', border: '1px solid #b8860b', fontSize: '0.75rem' }}>
                                <i className="bi bi-star-fill me-1"></i> Khách hàng thân thiết
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="row justify-content-center">
                    
                    {/* --- SIDEBAR MENU --- */}
                    <div className="col-lg-3 mb-4">
                        <div className="card border-0" style={{ backgroundColor: '#181818', borderRadius: '12px', border: '1px solid #2a2a2a' }}>
                            <div className="card-header bg-transparent border-bottom-0 pt-4 pb-2 px-4">
                                <h6 className="text-white fw-bold mb-0">Hồ sơ</h6>
                            </div>
                            <div className="list-group list-group-flush px-2 pb-3">
                                <button 
                                    onClick={() => setActiveTab('dashboard')} 
                                    className={`list-group-item list-group-item-action py-3 px-3 my-1 border-0 rounded-3 ${activeTab === 'dashboard' ? 'fw-bold' : ''}`}
                                    style={activeTab === 'dashboard' ? { background: 'linear-gradient(90deg, #ff416c, #ff4b2b)', color: 'white', boxShadow: '0 4px 15px rgba(255, 75, 43, 0.4)' } : { backgroundColor: 'transparent', color: '#a0a0a0' }}
                                >
                                    <i className="bi bi-grid-1x2-fill me-3"></i> Tổng quan
                                </button>
                                <button 
                                    onClick={() => setActiveTab('orders')} 
                                    className={`list-group-item list-group-item-action py-3 px-3 my-1 border-0 rounded-3 ${activeTab === 'orders' ? 'fw-bold' : ''}`}
                                    style={activeTab === 'orders' ? { background: 'linear-gradient(90deg, #ff416c, #ff4b2b)', color: 'white', boxShadow: '0 4px 15px rgba(255, 75, 43, 0.4)' } : { backgroundColor: 'transparent', color: '#a0a0a0' }}
                                >
                                    <i className="bi bi-bag-heart-fill me-3"></i> Lịch sử đơn hàng
                                </button>
                                <button 
                                    onClick={() => setActiveTab('edit-profile')} 
                                    className={`list-group-item list-group-item-action py-3 px-3 my-1 border-0 rounded-3 ${activeTab === 'edit-profile' ? 'fw-bold' : ''}`}
                                    style={activeTab === 'edit-profile' ? { background: 'linear-gradient(90deg, #ff416c, #ff4b2b)', color: 'white', boxShadow: '0 4px 15px rgba(255, 75, 43, 0.4)' } : { backgroundColor: 'transparent', color: '#a0a0a0' }}
                                >
                                    <i className="bi bi-person-lines-fill me-3"></i> Địa chỉ
                                </button>
                                <button 
                                    onClick={() => setActiveTab('change-password')} 
                                    className={`list-group-item list-group-item-action py-3 px-3 my-1 border-0 rounded-3 ${activeTab === 'change-password' ? 'fw-bold' : ''}`}
                                    style={activeTab === 'change-password' ? { background: 'linear-gradient(90deg, #ff416c, #ff4b2b)', color: 'white', boxShadow: '0 4px 15px rgba(255, 75, 43, 0.4)' } : { backgroundColor: 'transparent', color: '#a0a0a0' }}
                                >
                                    <i className="bi bi-shield-lock-fill me-3"></i> Bảo mật tài khoản
                                </button>
                                <button 
                                    onClick={logout} 
                                    className="list-group-item list-group-item-action py-3 px-3 my-1 border-0 rounded-3 mt-3 transition-all"
                                    style={{ backgroundColor: 'transparent', color: '#a0a0a0' }}
                                    onMouseEnter={(e) => { e.currentTarget.style.color = '#ff4b2b'; e.currentTarget.style.backgroundColor = 'rgba(255, 75, 43, 0.1)'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.color = '#a0a0a0'; e.currentTarget.style.backgroundColor = 'transparent'; }}
                                >
                                    <i className="bi bi-box-arrow-right me-3"></i> Đăng xuất
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* --- NỘI DUNG TABS --- */}
                    <div className="col-lg-7">
                        
                        {/* TAB: DASHBOARD */}
                        {activeTab === 'dashboard' && (
                            <div className="card border-0 p-4" style={{ backgroundColor: '#181818', borderRadius: '12px' }}>
                                <h6 className="fw-bold mb-4 text-white">Thống kê mua sắm</h6>
                                <div className="row g-3 mb-4">
                                    <div className="col-4">
                                        <div className="p-3 rounded text-center" style={{ backgroundColor: '#121212', border: '1px solid #333' }}>
                                            <h4 className="fw-bold mb-1" style={{ color: '#ff4d4d' }}>{totalOrders}</h4>
                                            <p className="mb-0 text-secondary" style={{ fontSize: '0.8rem' }}>Tổng đơn hàng</p>
                                        </div>
                                    </div>
                                    <div className="col-4">
                                        <div className="p-3 rounded text-center" style={{ backgroundColor: '#121212', border: '1px solid #333' }}>
                                            <h4 className="fw-bold mb-1" style={{ color: '#ff4d4d' }}>{pendingOrders}</h4>
                                            <p className="mb-0 text-secondary" style={{ fontSize: '0.8rem' }}>Đơn chờ xử lý</p>
                                        </div>
                                    </div>
                                    <div className="col-4">
                                        <div className="p-3 rounded text-center" style={{ backgroundColor: '#121212', border: '1px solid #333' }}>
                                            <h5 className="fw-bold mb-1" style={{ color: '#ff4d4d' }}>{totalSpent.toLocaleString('vi-VN')} đ</h5>
                                            <p className="mb-0 text-secondary" style={{ fontSize: '0.8rem' }}>Tổng chi tiêu</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Thành viên & Tiến trình hạng */}
                                <div className="p-4 rounded position-relative mb-4" style={{ background: 'linear-gradient(135deg, #dfa83d 0%, #fae596 50%, #c48c26 100%)', color: '#332200', boxShadow: '0 4px 15px rgba(223, 168, 61, 0.3)' }}>
                                    <div className="d-flex justify-content-between align-items-end mb-3">
                                        <div>
                                            <h6 className="fw-bold mb-1 d-flex align-items-center">
                                                <div className="rounded-circle bg-light d-inline-block me-2" style={{ width: '8px', height: '8px' }}></div>
                                                Thành viên Bạc
                                            </h6>
                                            <p className="small mb-0 opacity-75" style={{ fontSize: '0.75rem' }}>Đã chi tiêu: {totalSpent.toLocaleString('vi-VN')} đ</p>
                                        </div>
                                        <div className="text-end">
                                            <span className="fw-bold small">Thành viên Vàng</span>
                                            <p className="small mb-0 opacity-75" style={{ fontSize: '0.75rem' }}>Cần thêm {(Math.max(0, 5000000 - totalSpent)).toLocaleString('vi-VN')} đ</p>
                                        </div>
                                    </div>
                                    <div className="progress mb-3" style={{ height: '6px', backgroundColor: 'rgba(0,0,0,0.2)' }}>
                                        <div className="progress-bar" role="progressbar" style={{ width: `${Math.min(100, (totalSpent / 5000000) * 100)}%`, background: 'linear-gradient(90deg, #ff4d4d, #ff1744)', boxShadow: '0 0 10px #ff1744' }}></div>
                                    </div>
                                    <div className="small opacity-75" style={{ fontSize: '0.7rem' }}>
                                        <i className="bi bi-info-circle me-1"></i> Hạng thẻ hiện tại của bạn được nhận mã giảm giá 5% hàng tháng. Lên hạng Vàng để nhận giảm giá 10% và miễn phí giao hàng!
                                    </div>
                                </div>

                                {/* Đơn hàng gần nhất */}
                                <div>
                                    <h6 className="fw-bold mb-3 text-white"><i className="bi bi-box me-2"></i>Đơn hàng gần đây</h6>
                                    {orders.length > 0 ? (
                                        <div className="list-group">
                                            {orders.slice(0, 3).map(order => {
                                                const total = order.orderDetails?.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0) || 0;
                                                return (
                                                    <div key={order.id} className="d-flex justify-content-between align-items-center p-3 mb-2 rounded" style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}>
                                                        <div className="d-flex align-items-center">
                                                            <div className="bg-dark p-2 rounded text-secondary me-3 border" style={{ borderColor: '#333' }}>
                                                                <i className="bi bi-receipt fs-5"></i>
                                                            </div>
                                                            <div>
                                                                <h6 className="mb-1 fw-bold text-white fs-6">Đơn hàng #{order.id}</h6>
                                                                <small className="text-secondary" style={{ fontSize: '0.75rem' }}><i className="bi bi-calendar-event me-1"></i> {new Date(order.orderDate).toLocaleDateString('vi-VN')} &bull; {order.orderDetails?.length || 0} sản phẩm</small>
                                                            </div>
                                                        </div>
                                                        <div className="text-end">
                                                            <div className="fw-bold text-white mb-1" style={{ fontSize: '0.9rem' }}>{total.toLocaleString('vi-VN')} đ</div>
                                                            {getStatusBadge(order.status)}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                            {orders.length > 3 && (
                                                <button onClick={() => setActiveTab('orders')} className="btn btn-danger w-100 mt-2 fw-bold rounded-3 py-2" style={{ background: 'linear-gradient(90deg, #d32f2f, #f44336)', border: 'none' }}>Xem tất cả đơn hàng &gt;</button>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="text-center p-4 rounded" style={{ backgroundColor: '#121212', border: '1px dashed #333' }}>
                                            <p className="text-secondary mb-2">Bạn chưa có đơn hàng nào.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* TAB: LỊCH SỬ ĐƠN HÀNG */}
                        {activeTab === 'orders' && (
                            <div className="card border-0 p-4" style={{ backgroundColor: '#181818', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.5)' }}>
                                <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4" style={{ borderColor: '#333' }}>
                                    <h5 className="fw-bold text-white mb-0"><i className="bi bi-clock-history me-2" style={{ color: '#ff416c' }}></i>Lịch sử mua hàng</h5>
                                    <select 
                                        className="form-select form-select-sm w-auto text-white border-0 shadow-none fw-bold px-3 py-2"
                                        style={{ backgroundColor: '#2a2a2a', borderRadius: '8px' }}
                                        value={orderFilter}
                                        onChange={(e) => setOrderFilter(e.target.value)}
                                    >
                                        <option value="all">Tất cả đơn hàng</option>
                                        <option value="pending">Chờ duyệt</option>
                                        <option value="completed">Hoàn thành</option>
                                        <option value="cancelled">Đã hủy</option>
                                    </select>
                                </div>
                                
                                {loading ? (
                                    <div className="text-center p-5"><div className="spinner-border text-danger" role="status"></div></div>
                                ) : filteredOrders.length > 0 ? (
                                    <div className="accordion" id="ordersAccordion" style={{ '--bs-accordion-bg': '#1e1e1e', '--bs-accordion-color': '#fff', '--bs-accordion-border-color': '#333', '--bs-accordion-btn-color': '#fff', '--bs-accordion-active-bg': '#252525', '--bs-accordion-active-color': '#fff' }}>
                                        {filteredOrders.map((order, index) => {
                                            const total = order.orderDetails?.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0) || 0;
                                            const isExpanded = expandedOrder === order.id;
                                            
                                            return (
                                                <div key={order.id} className="accordion-item border-0 mb-3 rounded-3 overflow-hidden shadow-sm" style={{ backgroundColor: '#1e1e1e' }}>
                                                    <h2 className="accordion-header">
                                                        <button 
                                                            className={`accordion-button ${isExpanded ? '' : 'collapsed'} shadow-none p-4`}
                                                            style={{ backgroundColor: isExpanded ? '#2a2a2a' : '#1e1e1e' }}
                                                            type="button" 
                                                            onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                                                        >
                                                            <div className="d-flex justify-content-between align-items-center w-100 pe-3">
                                                                <div>
                                                                    <span className="fw-bold me-3 fs-5" style={{ color: '#fff' }}>Đơn hàng #{order.id}</span>
                                                                    <span className="small" style={{ color: '#ccc' }}><i className="bi bi-calendar-event me-2 text-info"></i>{new Date(order.orderDate).toLocaleDateString('vi-VN')}</span>
                                                                </div>
                                                                <div className="d-flex align-items-center">
                                                                    <span className="fw-bold me-4 fs-5" style={{ color: '#ff416c' }}>{total.toLocaleString('vi-VN')} đ</span>
                                                                    {getStatusBadge(order.status)}
                                                                </div>
                                                            </div>
                                                        </button>
                                                    </h2>
                                                    <div className={`accordion-collapse collapse ${isExpanded ? 'show' : ''}`}>
                                                        <div className="accordion-body pt-0 pb-4 px-4" style={{ backgroundColor: '#222' }}>
                                                            
                                                            <div className="p-4 rounded-3 mb-4 mt-3" style={{ backgroundColor: '#181818', borderLeft: '4px solid #ff416c', boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)' }}>
                                                                <h6 className="fw-bold text-white mb-4" style={{ fontSize: '0.95rem' }}>Trạng thái giao hàng</h6>
                                                                {order.status === 4 ? (
                                                                    <div className="text-danger fw-bold"><i className="bi bi-x-octagon-fill me-2 fs-5"></i>Đơn hàng đã bị hủy.</div>
                                                                ) : (
                                                                    <div className="d-flex justify-content-between position-relative pt-2">
                                                                        {[
                                                                            { label: 'Chờ duyệt', icon: 'bi-hourglass-split' },
                                                                            { label: 'Đã thanh toán', icon: 'bi-credit-card' },
                                                                            { label: 'Đang giao', icon: 'bi-truck' },
                                                                            { label: 'Hoàn thành', icon: 'bi-check-circle-fill' }
                                                                        ].map((step, idx) => {
                                                                            const isCompleted = idx <= order.status;
                                                                            const isActive = idx === order.status;
                                                                            return (
                                                                                <div key={idx} className="text-center" style={{ width: '25%', position: 'relative', zIndex: 2 }}>
                                                                                    <div className={`rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2 transition-all ${isCompleted ? 'text-white' : 'text-light'}`} 
                                                                                         style={{ 
                                                                                             width: isActive ? '45px' : '40px', 
                                                                                             height: isActive ? '45px' : '40px', 
                                                                                             backgroundColor: isCompleted ? (isActive ? '#ff416c' : '#28a745') : '#333',
                                                                                             border: isCompleted ? 'none' : '2px solid #666',
                                                                                             boxShadow: isCompleted ? `0 0 15px ${isActive ? '#ff416c' : '#28a745'}` : 'none'
                                                                                         }}>
                                                                                        <i className={`bi ${step.icon} ${isActive ? 'fs-5' : 'fs-6'}`}></i>
                                                                                    </div>
                                                                                    <h6 className={`small mb-0 ${isCompleted ? 'text-white fw-bold' : ''}`} style={{ fontSize: '0.85rem', color: isCompleted ? '#fff' : '#aaa' }}>{step.label}</h6>
                                                                                </div>
                                                                            );
                                                                        })}
                                                                        {/* Progress bar background line */}
                                                                        <div className="position-absolute" style={{ top: '20px', left: '12%', right: '12%', height: '4px', backgroundColor: '#333', zIndex: 1 }}>
                                                                            <div className="h-100 transition-all" style={{ width: `${(Math.min(3, order.status) / 3) * 100}%`, backgroundColor: '#28a745', boxShadow: '0 0 10px #28a745' }}></div>
                                                                        </div>
                                                                    </div>
                                                                )}
                                                            </div>

                                                            <div>
                                                                <h6 className="fw-bold text-white border-bottom pb-2 mb-3" style={{ fontSize: '0.95rem', borderColor: '#555' }}>Sản phẩm đã mua</h6>
                                                                {order.orderDetails && order.orderDetails.map((item, idx) => (
                                                                    <div key={idx} className="d-flex justify-content-between align-items-center p-3 mb-2 rounded-3" style={{ backgroundColor: '#222', border: '1px solid #444' }}>
                                                                        <div className="d-flex align-items-center">
                                                                            <div className="rounded p-2 me-3 text-center d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px', border: '1px solid #666', backgroundColor: '#333' }}>
                                                                                <i className="bi bi-box fs-4 text-white"></i>
                                                                            </div>
                                                                            <div>
                                                                                <div className="text-white fw-bold mb-1" style={{ fontSize: '1rem' }}>{item.product?.name || `Sản phẩm #${item.productId}`}</div>
                                                                                <div style={{ color: '#ccc', fontSize: '0.85rem' }}>Đơn giá: <span className="text-white">{item.unitPrice.toLocaleString('vi-VN')} đ</span></div>
                                                                            </div>
                                                                        </div>
                                                                        <div className="text-end">
                                                                            <div className="mb-1" style={{ color: '#ccc', fontSize: '0.9rem' }}>Số lượng: <span className="text-white fw-bold">x{item.quantity}</span></div>
                                                                            <div className="fw-bold fs-5" style={{ color: '#ff416c' }}>{(item.quantity * item.unitPrice).toLocaleString('vi-VN')} đ</div>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="text-center p-5 text-secondary">
                                        <p>Không tìm thấy đơn hàng nào.</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB: CẬP NHẬT TÀI KHOẢN */}
                        {activeTab === 'edit-profile' && (
                            <div className="card border-0 p-4" style={{ backgroundColor: '#181818', borderRadius: '12px' }}>
                                <h6 className="fw-bold mb-4 text-white border-bottom border-secondary pb-3"><i className="bi bi-person-lines-fill me-2 text-danger"></i>Sổ địa chỉ & Liên hệ</h6>
                                
                                {profileMsg.text && (
                                    <div className={`alert alert-${profileMsg.type} bg-${profileMsg.type === 'success' ? 'success' : 'danger'} text-white border-0`} role="alert">
                                        {profileMsg.text}
                                    </div>
                                )}

                                <form onSubmit={handleUpdateProfile} className="row g-4">
                                    <div className="col-md-6">
                                        <label className="form-label text-secondary small">Email Đăng Nhập</label>
                                        <input type="text" className="form-control bg-dark border-0 text-secondary" value={username} disabled />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label text-secondary small">Số điện thoại</label>
                                        <input 
                                            type="tel" 
                                            className="form-control text-white" 
                                            style={{ backgroundColor: '#121212', border: '1px solid #333' }}
                                            value={phone} 
                                            onChange={(e) => setPhone(e.target.value)}
                                        />
                                    </div>
                                    <div className="col-12 mt-3">
                                        <label className="form-label text-secondary small">Họ và tên</label>
                                        <input 
                                            type="text" 
                                            className="form-control text-white" 
                                            style={{ backgroundColor: '#121212', border: '1px solid #333' }}
                                            value={fullName} 
                                            onChange={(e) => setFullName(e.target.value)}
                                            required 
                                        />
                                    </div>
                                    <div className="col-12 mt-3">
                                        <label className="form-label text-secondary small">Địa chỉ giao hàng</label>
                                        <textarea 
                                            className="form-control text-white" 
                                            rows="4"
                                            style={{ backgroundColor: '#121212', border: '1px solid #333', resize: 'none' }}
                                            value={address} 
                                            onChange={(e) => setAddress(e.target.value)}
                                        ></textarea>
                                    </div>
                                    <div className="col-12 mt-4 text-end">
                                        <button type="submit" className="btn btn-danger px-5 fw-bold" style={{ background: 'linear-gradient(90deg, #d32f2f, #f44336)', border: 'none' }}>
                                            Lưu thay đổi
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* TAB: ĐỔI MẬT KHẨU */}
                        {activeTab === 'change-password' && (
                            <div className="card border-0 p-4" style={{ backgroundColor: '#181818', borderRadius: '12px' }}>
                                <h6 className="fw-bold mb-4 text-white border-bottom border-secondary pb-3"><i className="bi bi-shield-lock-fill me-2 text-danger"></i>Bảo mật tài khoản</h6>
                                
                                {passwordMsg.text && (
                                    <div className={`alert alert-${passwordMsg.type} bg-${passwordMsg.type === 'success' ? 'success' : 'danger'} text-white border-0`} role="alert">
                                        {passwordMsg.text}
                                    </div>
                                )}

                                <form onSubmit={handleChangePassword} className="row justify-content-center">
                                    <div className="col-md-9 g-3">
                                        <div className="mb-3">
                                            <label className="form-label text-secondary small">Mật khẩu hiện tại</label>
                                            <input 
                                                type="password" 
                                                className="form-control text-white" 
                                                style={{ backgroundColor: '#121212', border: '1px solid #333' }}
                                                value={passwords.oldPassword} 
                                                onChange={(e) => setPasswords({...passwords, oldPassword: e.target.value})}
                                                required 
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label text-secondary small">Mật khẩu mới</label>
                                            <input 
                                                type="password" 
                                                className="form-control text-white" 
                                                style={{ backgroundColor: '#121212', border: '1px solid #333' }}
                                                value={passwords.newPassword} 
                                                onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
                                                required 
                                            />
                                        </div>
                                        <div className="mb-4">
                                            <label className="form-label text-secondary small">Xác nhận mật khẩu mới</label>
                                            <input 
                                                type="password" 
                                                className="form-control text-white" 
                                                style={{ backgroundColor: '#121212', border: '1px solid #333' }}
                                                value={passwords.confirmPassword} 
                                                onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})}
                                                required 
                                            />
                                        </div>
                                        <div className="text-end mt-2">
                                            <button type="submit" className="btn btn-danger px-5 fw-bold" style={{ background: 'linear-gradient(90deg, #d32f2f, #f44336)', border: 'none' }}>
                                                Cập nhật mật khẩu
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        )}
                        
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Profile;
