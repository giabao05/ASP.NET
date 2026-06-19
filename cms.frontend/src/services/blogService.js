import axiosClient from '../api/axiosClient';

const blogService = {
    getAllPosts: () => axiosClient.get('/posts'),
    getPostDetail: (id) => axiosClient.get(`/posts/${id}`)
};

export default blogService;