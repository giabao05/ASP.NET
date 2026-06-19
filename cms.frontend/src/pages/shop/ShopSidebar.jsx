import React from 'react';

const ShopSidebar = ({ filters, setFilters }) => {
    const connections = ["Wireless", "Wired", "Bluetooth"];
    const brands = ["Logitech", "Razer", "SteelSeries"];

    const styles = {
        sidebar: {
            borderRadius: '15px',
            backgroundColor: '#ffffff',
            border: '1px solid #f0f0f0',
            padding: '20px'
        },
        sectionTitle: {
            fontSize: '0.95rem',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            color: '#333',
            marginBottom: '15px'
        },
        checkboxLabel: {
            cursor: 'pointer',
            fontSize: '0.95rem',
            color: '#555',
            transition: 'color 0.2s'
        }
    };

    const handleCheckboxChange = (category, value) => {
        setFilters(prev => {
            const currentList = prev[category] || [];
            const newList = currentList.includes(value)
                ? currentList.filter(item => item !== value)
                : [...currentList, value];
            return { ...prev, [category]: newList };
        });
    };

    const resetFilters = () => {
        setFilters({ connections: [], brands: [], price: 5000000 });
    };

    return (
        <div className="shadow-sm" style={styles.sidebar}>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0 fw-bold">Bộ lọc</h5>
                <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={resetFilters}
                    style={{ borderRadius: '20px', fontSize: '0.8rem' }}
                >
                    Xóa bộ lọc
                </button>
            </div>
            <hr />

            {/* Lọc theo giá */}
            <h6 style={styles.sectionTitle}>Giá tối đa</h6>
            <div className="mb-4">
                <div className="fw-bold text-danger mb-2">
                    {filters.price?.toLocaleString()} ₫
                </div>
                <input
                    type="range" className="form-range"
                    min="0" max="5000000" step="500000"
                    value={filters.price || 5000000}
                    onChange={(e) => setFilters(prev => ({ ...prev, price: Number(e.target.value) }))}
                />
            </div>

            {/* Lọc theo kết nối */}
            <h6 style={styles.sectionTitle}>Loại kết nối</h6>
            <ul className="list-unstyled mb-4">
                {connections.map(conn => (
                    <li key={conn} className="mb-2">
                        <label style={styles.checkboxLabel} className="d-flex align-items-center">
                            <input
                                type="checkbox" className="form-check-input me-2"
                                checked={filters.connections?.includes(conn)}
                                onChange={() => handleCheckboxChange('connections', conn)}
                            />
                            {conn}
                        </label>
                    </li>
                ))}
            </ul>

            {/* Lọc theo thương hiệu */}
            <h6 style={styles.sectionTitle}>Thương hiệu</h6>
            <ul className="list-unstyled">
                {brands.map(brand => (
                    <li key={brand} className="mb-2">
                        <label style={styles.checkboxLabel} className="d-flex align-items-center">
                            <input
                                type="checkbox" className="form-check-input me-2"
                                checked={filters.brands?.includes(brand)}
                                onChange={() => handleCheckboxChange('brands', brand)}
                            />
                            {brand}
                        </label>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ShopSidebar;