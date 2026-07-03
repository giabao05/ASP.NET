import React, { useState, useEffect } from 'react';
import categoryService from '../../services/categoryService';

const ShopSidebar = ({ filters, setFilters }) => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await categoryService.getAll();
                setCategories(data);
            } catch (error) {
                console.error("Lỗi khi tải danh mục:", error);
            }
        };
        fetchCategories();
    }, []);

    const styles = {
        sidebar: {
            borderRadius: '20px',
            backgroundColor: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            padding: '25px',
            color: '#fff'
        },
        sectionTitle: {
            fontSize: '0.95rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: '#fff',
            marginBottom: '15px',
            fontWeight: 'bold'
        },
        checkboxLabel: {
            cursor: 'pointer',
            fontSize: '0.95rem',
            color: '#ccc',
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
        setFilters({ categories: [], minPrice: null, maxPrice: null });
    };

    return (
        <div className="shadow-lg" style={styles.sidebar}>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0 fw-bold text-white">Bộ lọc</h5>
                <button
                    className="btn btn-sm"
                    onClick={resetFilters}
                    style={{ borderRadius: '20px', fontSize: '0.8rem', border: '1px solid rgba(255,77,77,0.5)', color: 'var(--neon-red)', background: 'transparent' }}
                >
                    Xóa bộ lọc
                </button>
            </div>
            <hr style={{ borderColor: 'rgba(255,255,255,0.2)' }} />

            {/* Lọc theo giá */}
            <h6 style={styles.sectionTitle}>Giá tối đa</h6>
            <div className="mb-4">
                <div className="fw-bold mb-2" style={{ color: 'var(--neon-red)' }}>
                    {filters.maxPrice ? filters.maxPrice.toLocaleString() : "5,000,000"} ₫
                </div>
                <input
                    type="range" className="form-range"
                    min="0" max="5000000" step="100000"
                    value={filters.maxPrice || 5000000}
                    onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                />
            </div>

            {/* Lọc theo danh mục */}
            <h6 style={styles.sectionTitle}>Danh mục</h6>
            <ul className="list-unstyled mb-4">
                {categories.map(cat => (
                    <li key={cat.id} className="mb-2">
                        <label style={styles.checkboxLabel} className="d-flex align-items-center">
                            <input
                                type="checkbox" className="form-check-input me-2"
                                checked={filters.categories?.includes(cat.id)}
                                onChange={() => handleCheckboxChange('categories', cat.id)}
                            />
                            {cat.name}
                        </label>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ShopSidebar;