import React, { useContext } from 'react';
import { CartContext } from '../../context/CartContext';

const CartTable = () => {
    const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);

    return (
        <div className="table-responsive">
            <table className="table align-middle">
                <thead>
                    <tr>
                        <th>Sản phẩm</th>
                        <th>Giá</th>
                        <th>Số lượng</th>
                        <th>Thành tiền</th>
                        <th>Xóa</th>
                    </tr>
                </thead>
                <tbody>
                    {cartItems.length > 0 ? (
                        cartItems.map((item) => {
                            const price = typeof item.price === 'number' ? item.price : 0;
                            const quantity = item.quantity || 1;
                            return (
                                <tr key={item.id}>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <img
                                                src={item.imageUrl ? (item.imageUrl.startsWith('http') ? item.imageUrl : `https://localhost:7130${item.imageUrl}`) : `https://picsum.photos/seed/${item.id}/60/60`}
                                                alt={item.name}
                                                style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }}
                                                className="me-3"
                                            />
                                            <span className="fw-semibold">{item.name}</span>
                                        </div>
                                    </td>
                                    <td className="text-danger fw-bold">{price.toLocaleString('vi-VN')} ₫</td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-outline-secondary"
                                            onClick={() => updateQuantity(item.id, quantity - 1)}
                                        >-</button>
                                        <span className="mx-2 fw-bold">{quantity}</span>
                                        <button
                                            className="btn btn-sm btn-outline-secondary"
                                            onClick={() => updateQuantity(item.id, quantity + 1)}
                                        >+</button>
                                    </td>
                                    <td className="fw-bold">{(price * quantity).toLocaleString('vi-VN')} ₫</td>
                                    <td>
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => removeFromCart(item.id)}
                                        >×</button>
                                    </td>
                                </tr>
                            );
                        })
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center py-4 text-muted">
                                Giỏ hàng của bạn đang trống.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};
export default CartTable;