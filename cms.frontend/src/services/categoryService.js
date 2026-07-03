import axiosClient from '../api/axiosClient';

const categoryService = {
    // Lấy toàn bộ danh mục sản phẩm
    getAll: () => axiosClient.get('/CategoryProducts'),

    // Lấy chi tiết danh mục theo ID
    getById: (id) => axiosClient.get(`/CategoryProducts/${id}`)
};

export default categoryService;
