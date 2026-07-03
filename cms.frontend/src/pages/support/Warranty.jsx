import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const Warranty = () => {
    return (
        <div className="warranty-page">
            <Header />
            <div className="container py-5">
                <div className="bg-white p-5 rounded shadow-sm border-top border-4 border-success">
                    <h2 className="fw-bold mb-4 border-bottom pb-3 text-success"><i className="bi bi-shield-check me-3"></i>Chính sách bảo hành</h2>
                    
                    <div className="mb-4">
                        <h5 className="fw-bold text-dark">1. Điều kiện bảo hành</h5>
                        <ul className="text-muted">
                            <li>Sản phẩm còn trong thời hạn bảo hành (được tính từ ngày mua hàng in trên hóa đơn).</li>
                            <li>Sản phẩm gặp sự cố kỹ thuật do lỗi của nhà sản xuất (lỗi switch, lỗi mắt đọc, lỗi kết nối...).</li>
                            <li>Sản phẩm còn nguyên tem bảo hành, không bị rách, chắp vá hay có dấu hiệu tẩy xóa.</li>
                            <li>Sản phẩm không bị tác động vật lý (rơi vỡ, móp méo, vào nước, cháy nổ, ẩm mốc...).</li>
                        </ul>
                    </div>

                    <div className="mb-4">
                        <h5 className="fw-bold text-dark">2. Thời gian bảo hành</h5>
                        <p className="text-muted">
                            - <strong>Chuột Gaming cao cấp (Logitech G, Razer, SteelSeries):</strong> Bảo hành chính hãng 24 tháng.<br/>
                            - <strong>Chuột văn phòng, chuột không dây cơ bản:</strong> Bảo hành chính hãng 12 tháng.<br/>
                            - <strong>Đổi mới 1-1:</strong> Trong 30 ngày đầu tiên nếu sản phẩm có lỗi phần cứng từ NSX.
                        </p>
                    </div>

                    <div className="mb-4">
                        <h5 className="fw-bold text-dark">3. Quy trình gửi bảo hành</h5>
                        <p className="text-muted">
                            Quý khách vui lòng mang sản phẩm trực tiếp đến cửa hàng hoặc gửi qua đường bưu điện về trung tâm bảo hành của chúng tôi. Thời gian xử lý bảo hành thường kéo dài từ 3-7 ngày làm việc.
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Warranty;
