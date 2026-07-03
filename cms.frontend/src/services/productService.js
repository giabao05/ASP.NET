import axiosClient from '../api/axiosClient';

const productService = {
    // Lấy toàn bộ sản phẩm (hỗ trợ phân trang và tìm kiếm, lọc giá)
    getAll: (page = 1, limit = 8, search = '', minPrice = null, maxPrice = null) => {
        let url = `/products?page=${page}&limit=${limit}&search=${search}`;
        if (minPrice !== null && minPrice !== '') url += `&minPrice=${minPrice}`;
        if (maxPrice !== null && maxPrice !== '') url += `&maxPrice=${maxPrice}`;
        return axiosClient.get(url);
    },

    // Lấy chi tiết sản phẩm theo ID
    getById: (id) => axiosClient.get(`/products/${id}`),

    // Lấy sản phẩm nổi bật (có nhiều lượt mua nhất từ đơn hàng đã thanh toán)
    getFeatured: (limit = 3) => axiosClient.get(`/products/featured?limit=${limit}`),

    // Tìm kiếm
    search: (keyword) => axiosClient.get(`/products?search=${keyword}`)
};

export default productService;