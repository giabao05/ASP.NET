import React from 'react';

const ShopHeader = ({ productCount, onSortChange }) => {
    // Styles tối ưu cho giao diện E-commerce
    const styles = {
        headerContainer: {
            padding: '10px 0',
            backgroundColor: '#ffffff'
        },
        selectInput: {
            borderRadius: '8px',
            border: '1px solid #dee2e6',
            padding: '8px 15px',
            fontSize: '0.9rem',
            cursor: 'pointer',
            transition: 'border-color 0.2s'
        },
        counterText: {
            fontSize: '1rem',
            color: '#6c757d'
        }
    };

    return (
        <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3" style={styles.headerContainer}>
            <h5 className="mb-0" style={styles.counterText}>
                Hiển thị <span className="text-dark fw-bold">{productCount}</span> sản phẩm
            </h5>

            <div className="d-flex align-items-center">
                <label className="me-2 text-muted small d-none d-md-block">Sắp xếp:</label>
                <select
                    className="form-select shadow-sm"
                    style={styles.selectInput}
                    onChange={(e) => onSortChange(e.target.value)}
                >
                    <option value="newest">Mới nhất</option>
                    <option value="price-asc">Giá thấp đến cao</option>
                    <option value="price-desc">Giá cao đến thấp</option>
                </select>
            </div>
        </div>
    );
};

export default ShopHeader;