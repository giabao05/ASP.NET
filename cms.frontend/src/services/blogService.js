import axiosClient from '../api/axiosClient';

const blogService = {
    getAllPosts: (page = 1, limit = 6) => axiosClient.get(`/posts?page=${page}&limit=${limit}`),
    getPostDetail: (id) => axiosClient.get(`/posts/${id}`)
};

export default blogService;