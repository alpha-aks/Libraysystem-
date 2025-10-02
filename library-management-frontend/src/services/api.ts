import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const login = async (credentials: { username: string; password: string }) => {
  // TODO: Replace with actual API call
  // This is a mock response - in a real app, this would be an actual API call
  if (credentials.username === 'admin' && credentials.password === 'admin123') {
    return {
      token: 'mock-jwt-token',
      userId: '1',
      role: 'admin',
    };
  }
  throw new Error('Invalid credentials');
};

// Books API
export const getBooks = async (params = {}) => {
  // TODO: Implement actual API call
  return [];
};

export const addBook = async (bookData: any) => {
  // TODO: Implement actual API call
  return { ...bookData, id: Date.now().toString() };
};

// Members API
export const getMembers = async () => {
  // TODO: Implement actual API call
  return [];
};

export default api;
