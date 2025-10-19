import axios from 'axios';
import { Post, PostType } from '../types/Post';

const API_BASE = 'http://localhost:8080/api';

// Добавьте интерцептор для отладки
axios.interceptors.request.use(request => {
  console.log('Starting Request', request);
  return request;
});

axios.interceptors.response.use(response => {
  console.log('Response:', response);
  return response;
}, error => {
  console.error('API Error:', error);
  return Promise.reject(error);
});

export const api = {
  getPosts: (): Promise<Post[]> => 
    axios.get(`${API_BASE}/posts`).then(res => res.data),

  getPostsByType: (type: PostType): Promise<Post[]> =>
    axios.get(`${API_BASE}/posts/type/${type}`).then(res => res.data),

  createPost: (post: Omit<Post, 'id' | 'createdAt' | 'author' | 'comments'>): Promise<Post> =>
    axios.post(`${API_BASE}/posts`, post).then(res => res.data),

  searchPosts: (query: string): Promise<Post[]> =>
    axios.get(`${API_BASE}/posts/search?q=${encodeURIComponent(query)}`).then(res => res.data)
};