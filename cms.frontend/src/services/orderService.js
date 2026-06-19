import axiosClient from '../api/axiosClient';

export const orderService = {
    // POST: Tạo đơn hàng mới
    // 'data' sẽ bao gồm: customerInfo, orderDetails (mảng sản phẩm), totalAmount
    createOrder: (data) => {
        return axiosClient.post('/orders', data);
    },

    // GET: Lấy danh sách đơn hàng của một khách hàng (dựa trên CustomerId)
    getOrdersByCustomer: (customerId) => {
        return axiosClient.get(`/orders/customer/${customerId}`);
    },

    // GET: Lấy chi tiết một đơn hàng cụ thể
    getOrderDetail: (orderId) => {
        return axiosClient.get(`/orders/${orderId}`);
    }
};