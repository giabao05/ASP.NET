import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const Shipping = () => {
    return (
        <div className="shipping-page">
            <Header />
            <div className="container py-5">
                <div className="bg-white p-5 rounded shadow-sm border-top border-4 border-primary">
                    <h2 className="fw-bold mb-4 border-bottom pb-3 text-primary"><i className="bi bi-truck me-3"></i>Chính sách giao hàng</h2>
                    
                    <div className="mb-4">
                        <h5 className="fw-bold text-dark">1. Phạm vi giao hàng</h5>
                        <p className="text-muted">
                            Chúng tôi hỗ trợ giao hàng toàn quốc, đến tất cả 63 tỉnh thành trên lãnh thổ Việt Nam thông qua các đối tác vận chuyển uy tín như Giao Hàng Nhanh, Giao Hàng Tiết Kiệm, Viettel Post.
                        </p>
                    </div>

                    <div className="mb-4">
                        <h5 className="fw-bold text-dark">2. Thời gian giao hàng</h5>
                        <ul className="text-muted">
                            <li><strong>Nội thành TP.HCM và Hà Nội:</strong> Giao trong ngày hoặc 1-2 ngày làm việc.</li>
                            <li><strong>Các tỉnh thành khác:</strong> Giao từ 2-4 ngày làm việc tùy thuộc vào khoảng cách địa lý.</li>
                            <li><strong>Giao hàng hỏa tốc:</strong> Hỗ trợ giao trong 2 tiếng tại nội thành TP.HCM (Áp dụng cho các đơn hàng đặt trước 16h00).</li>
                        </ul>
                    </div>

                    <div className="mb-4">
                        <h5 className="fw-bold text-dark">3. Phí vận chuyển</h5>
                        <p className="text-muted">
                            - <strong>Miễn phí vận chuyển:</strong> Áp dụng cho các đơn hàng có tổng giá trị từ 1,000,000 VNĐ trở lên.<br/>
                            - <strong>Phí tiêu chuẩn:</strong> 30,000 VNĐ cho mọi đơn hàng dưới 1,000,000 VNĐ.<br/>
                            - Phí giao hàng hỏa tốc sẽ được tính theo bảng giá của đơn vị vận chuyển tại thời điểm đặt hàng.
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Shipping;
