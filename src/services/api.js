import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const apiService = {
    getAll: async () => {
        const response = await apiClient.get('/posts?_limit=5');
        return response.data;
    },
    create: async (data) => {
        const response = await apiClient.post('/posts', data);
        return response.data;
    },

    update: async (id, data) => {
        const response = await apiClient.put(`/posts/${id}`, data);
        return response.data;
    },
    delete: async (id) => {
        const response = await apiClient.delete(`/posts/${id}`);
        return response.data;
    }
};