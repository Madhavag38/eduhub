import axios from 'axios';
import toast from 'react-hot-toast';
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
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
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 403 || error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('userType');
      window.location.href = '/signin';
      toast.error('Session expired. Please login again.');
    }
    return Promise.reject(error);
  }
);
export const userSignup = (data) => api.post('/user/signup', data);
export const userSignin = (data) => api.post('/user/signin', data);
export const adminSignup = (data) => api.post('/admin/signup', data);
export const adminSignin = (data) => api.post('/admin/signin', data);
export const getAllCourses = () => api.get('/course/preview');
export const purchaseCourse = async (courseId) => {
  const response = await api.post('/course/purchase', { courseId });
  return response;
};
export const getUserPurchases = () => api.get('/user/purchases');
export const createCourse = (data) => api.post('/admin/course', data);
export const updateCourse = (data) => api.put('/admin/course', data);
export const getAdminCourses = () => api.get('/admin/course/bulk');
export const getWishlist = async () => {
  const response = await api.get('/wishlist');
  return response;
};
export const addToWishlist = async (courseId) => {
  const response = await api.post('/wishlist', { courseId });
  return response;
};
export const removeFromWishlist = async (courseId) => {
  const response = await api.delete(`/wishlist/${courseId}`);
  return response;
};
export default api;