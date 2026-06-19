import React, { useEffect, useState, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';
import { CartContext } from '../../context/CartContext';

const VnPaySandbox = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { clearCart } = useContext(CartContext);
    const [loading, setLoading] = useState(false);

    const orderId = searchParams.get('orderId');
    const amount = searchParams.get('amount');

    const handlePayment = async (success) => {
        setLoading(true);
        if (success) {
            try {
                // Gọi callback backend để cập nhật trạng thái đã thanh toán
                await axiosClient.get(`/orders/${orderId}/vnpay-callback`);
                clearCart();
                alert('Thanh toán thành công! Giao dịch đã được ghi nhận.');
                navigate('/');
            } catch (err) {
                alert('Lỗi cập nhật trạng thái thanh toán.');
                navigate('/');
            }
        } else {
            alert('Bạn đã hủy thanh toán.');
            navigate('/');
        }
    };

    if (!orderId) return <div>Invalid Request</div>;

    return (
        <div className="container py-5 d-flex justify-content-center">
            <div className="card shadow-lg p-4" style={{ maxWidth: '500px', width: '100%', borderTop: '5px solid #005a9e' }}>
                <div className="text-center mb-4">
                    <h3 className="fw-bold" style={{ color: '#005a9e' }}>VNPAY SANDBOX (MOCK)</h3>
                    <p className="text-muted">Cổng thanh toán giả lập dành cho môi trường thử nghiệm</p>
                </div>
                
                <div className="bg-light p-3 rounded mb-4 text-center">
                    <h5>Số tiền cần thanh toán</h5>
                    <h2 className="text-danger fw-bold">{Number(amount).toLocaleString('vi-VN')} VND</h2>
                    <p className="mb-0 text-muted">Mã đơn hàng: #{orderId}</p>
                </div>

                <div className="alert alert-warning text-center">
                    <i className="bi bi-info-circle me-2"></i>
                    Đây là môi trường giả lập. Bấm nút dưới đây để kết thúc quy trình thanh toán.
                </div>

                <div className="d-grid gap-3 mt-4">
                    <button className="btn btn-primary btn-lg fw-bold" onClick={() => handlePayment(true)} disabled={loading}>
                        {loading ? 'Đang xử lý...' : 'Xác Nhận Thanh Toán Thành Công'}
                    </button>
                    <button className="btn btn-outline-danger" onClick={() => handlePayment(false)} disabled={loading}>
                        Hủy Giao Dịch
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VnPaySandbox;
