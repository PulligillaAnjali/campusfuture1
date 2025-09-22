import axios from 'axios';

// Change the baseURL to your backend port and path
const API = axios.create({
  baseURL: 'http://localhost:5001/api', // your backend base URL here
});

// Attach token from localStorage if present
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
}, (error) => {
  return Promise.reject(error);
});

export default API;
