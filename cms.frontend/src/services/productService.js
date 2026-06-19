import axiosClient from '../api/axiosClient';

const productService = {
    // Lấy toàn bộ sản phẩm (hỗ trợ phân trang và tìm kiếm)
    getAll: (page = 1, limit = 8, search = '') => 
        axiosClient.get(`/products?page=${page}&limit=${limit}&search=${search}`),

    // Lấy chi tiết sản phẩm theo ID
    getById: (id) => axiosClient.get(`/products/${id}`),

    // Tìm kiếm
    search: (keyword) => axiosClient.get(`/products?search=${keyword}`)
};

export default productService;