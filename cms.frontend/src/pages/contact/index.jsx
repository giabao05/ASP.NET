import React, { useState } from 'react';
import axios from 'axios';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    
    const [status, setStatus] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', text: '' });

        try {
            const response = await axios.post(`${process.env.REACT_APP_API_URL || 'https://localhost:7130/api'}/Contact/send`, formData);
            setStatus({ type: 'success', text: response.data.message || 'Gửi lời nhắn thành công!' });
            setFormData({ name: '', email: '', phone: '', message: '' }); // Reset form
        } catch (error) {
            console.error('Lỗi khi gửi liên hệ:', error);
            setStatus({ type: 'danger', text: error.response?.data?.message || 'Có lỗi xảy ra. Vui lòng thử lại sau.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: '#0a0a0a', minHeight: '100vh', color: '#f0f0f0', fontFamily: "'Inter', sans-serif" }}>
            <Header />
            
            {/* Banner Section */}
            <div className="py-5" style={{ background: 'linear-gradient(135deg, #111 0%, #1a1a1a 100%)', borderBottom: '1px solid #333' }}>
                <div className="container text-center">
                    <h1 className="fw-bold text-white mb-3" style={{ fontSize: '3rem' }}>Liên Hệ Với Chúng Tôi</h1>
                    <p className="text-secondary fs-5 mx-auto" style={{ maxWidth: '600px' }}>
                        Bạn có thắc mắc hay cần hỗ trợ? Đừng ngần ngại để lại lời nhắn, đội ngũ BaoCMS SHOP sẽ phản hồi bạn sớm nhất có thể.
                    </p>
                </div>
            </div>

            <div className="container py-5">
                <div className="row g-5">
                    {/* Contact Information & Map */}
                    <div className="col-lg-5">
                        <div className="p-4 rounded-4 shadow-lg mb-4" style={{ backgroundColor: '#181818', border: '1px solid #2a2a2a' }}>
                            <h4 className="fw-bold text-white mb-4"><i className="bi bi-geo-alt-fill text-danger me-2"></i>Thông Tin Liên Hệ</h4>
                            
                            <div className="d-flex mb-4">
                                <div className="bg-dark rounded-circle d-flex align-items-center justify-content-center me-3 border border-secondary" style={{ width: '50px', height: '50px' }}>
                                    <i className="bi bi-geo-alt fs-4 text-white"></i>
                                </div>
                                <div>
                                    <h6 className="text-white fw-bold mb-1">Địa chỉ cửa hàng</h6>
                                    <p className="text-secondary mb-0">20 Tăng Nhơn Phú, Phước Long B<br/>Thành phố Thủ Đức, TP. HCM</p>
                                </div>
                            </div>
                            
                            <div className="d-flex mb-4">
                                <div className="bg-dark rounded-circle d-flex align-items-center justify-content-center me-3 border border-secondary" style={{ width: '50px', height: '50px' }}>
                                    <i className="bi bi-telephone fs-4 text-white"></i>
                                </div>
                                <div>
                                    <h6 className="text-white fw-bold mb-1">Số điện thoại</h6>
                                    <p className="text-secondary mb-0">0987.654.321 (Zalo/Viber)</p>
                                </div>
                            </div>

                            <div className="d-flex mb-4">
                                <div className="bg-dark rounded-circle d-flex align-items-center justify-content-center me-3 border border-secondary" style={{ width: '50px', height: '50px' }}>
                                    <i className="bi bi-envelope fs-4 text-white"></i>
                                </div>
                                <div>
                                    <h6 className="text-white fw-bold mb-1">Email hỗ trợ</h6>
                                    <p className="text-secondary mb-0">giabaolesag@gmail.com</p>
                                </div>
                            </div>
                        </div>

                        {/* Google Maps Embed */}
                        <div className="rounded-4 overflow-hidden border" style={{ borderColor: '#2a2a2a', height: '300px' }}>
                            <iframe 
                                src="https://maps.google.com/maps?q=Trường%20Cao%20đẳng%20Công%20Thương%20TP%20Hồ%20Chí%20Minh&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen="" 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Bản đồ đường đi"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="col-lg-7">
                        <div className="p-5 rounded-4 shadow-lg h-100" style={{ backgroundColor: '#181818', border: '1px solid #2a2a2a' }}>
                            <h3 className="fw-bold text-white mb-2">Gửi Lời Nhắn</h3>
                            <p className="text-secondary mb-4">Mọi thắc mắc của bạn sẽ được gửi trực tiếp đến hộp thư quản trị của chúng tôi.</p>
                            
                            {status.text && (
                                <div className={`alert alert-${status.type} bg-${status.type === 'success' ? 'success' : 'danger'} text-white border-0 shadow-sm`} role="alert">
                                    <i className={`bi bi-${status.type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2`}></i>
                                    {status.text}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="row g-4">
                                <div className="col-md-6">
                                    <label className="form-label fw-bold" style={{ color: '#aaa' }}>Họ và tên *</label>
                                    <input 
                                        type="text" 
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="form-control text-white p-3" 
                                        style={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '10px' }} 
                                        placeholder="Nhập tên của bạn"
                                        required 
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label fw-bold" style={{ color: '#aaa' }}>Số điện thoại</label>
                                    <input 
                                        type="tel" 
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="form-control text-white p-3" 
                                        style={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '10px' }} 
                                        placeholder="Nhập số điện thoại"
                                    />
                                </div>
                                <div className="col-12">
                                    <label className="form-label fw-bold" style={{ color: '#aaa' }}>Email *</label>
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="form-control text-white p-3" 
                                        style={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '10px' }} 
                                        placeholder="Địa chỉ email để chúng tôi phản hồi"
                                        required 
                                    />
                                </div>
                                <div className="col-12">
                                    <label className="form-label fw-bold" style={{ color: '#aaa' }}>Nội dung lời nhắn *</label>
                                    <textarea 
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="form-control text-white p-3" 
                                        rows="5" 
                                        style={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '10px', resize: 'none' }} 
                                        placeholder="Nhập nội dung bạn cần hỗ trợ..."
                                        required
                                    ></textarea>
                                </div>
                                <div className="col-12 mt-4 text-end">
                                    <button 
                                        type="submit" 
                                        className="btn btn-danger py-3 px-5 fw-bold rounded-pill text-uppercase shadow" 
                                        style={{ background: 'linear-gradient(90deg, #ff416c, #ff4b2b)', border: 'none', letterSpacing: '1px' }}
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Đang gửi...</>
                                        ) : (
                                            <><i className="bi bi-send-fill me-2"></i> Gửi Đi</>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Contact;
