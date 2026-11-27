import axios from 'axios';
import store from '../store';
import router from '../router';
import { ElMessage } from 'element-plus';
const http = axios.create({ baseURL: '/api', timeout: 30000 });
http.interceptors.request.use(config => {
  const token = localStorage.getItem('bm_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
http.interceptors.response.use(response => {
  if (response.data?.code && response.data.code !== 200) {
    const error = new Error(response.data.message || '请求失败');
    ElMessage.error(error.message); return Promise.reject(error);
  }
  return response;
}, error => {
  if (error.response?.status === 401) {
    store.commit('updateIsLogin', false); store.commit('updateUser', {});
    localStorage.removeItem('bm_token'); router.replace('/login');
  }
  ElMessage.error(error.response?.data?.message || '请求失败，请检查服务连接');
  return Promise.reject(error);
});
export const get = (url, config) => http.get(url, config);
export const post = (url, data, config) => http.post(url, data, config);
