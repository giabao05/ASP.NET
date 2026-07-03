import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    // 1. Thêm sản phẩm vào giỏ
    const addToCart = (product) => {
        const existingItem = cartItems.find((item) => item.id === product.id);
        const currentQty = existingItem ? existingItem.quantity : 0;

        if (currentQty + 1 > product.stockQuantity) {
            alert("Số lượng sản phẩm trong kho không đủ!");
            return false;
        }

        setCartItems((prevItems) => {
            const existing = prevItems.find((item) => item.id === product.id);
            if (existing) {
                // Nếu đã có, tăng số lượng
                return prevItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: (item.quantity || 1) + 1 }
                        : item
                );
            }
            // Nếu chưa có, thêm mới với quantity = 1
            return [...prevItems, { ...product, quantity: 1 }];
        });
        alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
        return true;
    };

    // 2. Xóa sản phẩm khỏi giỏ
    const removeFromCart = (productId) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
    };

    // 3. Cập nhật số lượng sản phẩm
    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(productId);
            return;
        }

        const itemToUpdate = cartItems.find((item) => item.id === productId);
        if (itemToUpdate && newQuantity > itemToUpdate.stockQuantity) {
            alert("Số lượng sản phẩm trong kho không đủ!");
            return;
        }

        setCartItems((prevItems) =>
            prevItems.map((item) =>
                item.id === productId
                    ? { ...item, quantity: newQuantity }
                    : item
            )
        );
    };

    // 4. Xóa toàn bộ giỏ hàng (sau khi đặt hàng thành công)
    const clearCart = () => {
        setCartItems([]);
    };

    // 5. Tính tổng tiền — price là kiểu number từ Backend
    const getCartTotal = () => {
        return cartItems.reduce((total, item) => {
            const price = typeof item.price === 'number' ? item.price : 0;
            return total + price * (item.quantity || 1);
        }, 0);
    };

    // 6. Đếm tổng số lượng sản phẩm trong giỏ
    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + (item.quantity || 1), 0);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartCount }}>
            {children}
        </CartContext.Provider>
    );
};