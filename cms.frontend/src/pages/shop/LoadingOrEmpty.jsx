import React from 'react';

const LoadingOrEmpty = ({ isLoading, hasData }) => {
    // CSS trực tiếp cho các trạng thái
    const styles = {
        container: {
            padding: '80px 20px',
            animation: 'fadeIn 0.5s ease'
        },
        spinner: {
            width: '3rem',
            height: '3rem',
            borderWidth: '0.3em'
        },
        icon: {
            width: '120px',
            opacity: '0.4',
            marginBottom: '20px',
            filter: 'grayscale(100%)' // Làm icon đen trắng trông nghệ thuật hơn
        }
    };

    if (isLoading) {
        return (
            <div className="text-center" style={styles.container}>
                <div className="spinner-border text-danger" role="status" style={styles.spinner}>
                    <span className="visually-hidden">Đang tải...</span>
                </div>
                <p className="mt-3 fw-bold text-muted" style={{ letterSpacing: '1px' }}>
                    ĐANG TẢI DỮ LIỆU...
                </p>
            </div>
        );
    }

    if (!hasData) {
        return (
            <div className="text-center" style={styles.container}>
                <img
                    src="https://cdn-icons-png.flaticon.com/512/7486/7486744.png"
                    alt="empty"
                    style={styles.icon}
                />
                <h5 className="text-muted fw-normal">Hiện tại chưa có sản phẩm nào!</h5>
                <p className="text-muted small">Vui lòng quay lại sau nhé.</p>
            </div>
        );
    }

    return null;
};

export default LoadingOrEmpty;