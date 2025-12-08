import axios from 'axios';
const API=axios.create({
  baseURL:import.meta.env.VITE_API_URL || 'https://autoz-debug-asesment.vercel.app/api',});

API.interceptors.request.use((config)=>{
    const token=localStorage.getItem('token');
    if(token){
      config.headers.Authorization=`Bearer ${token}`;
    }
    return config;
  },
  (error)=>{
    return Promise.reject(error);
  }
);
API.interceptors.response.use((response) => response,(error) => {
    if (error.response?.status===401) {
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
      window.location.href='/login';
    }
    return Promise.reject(error);
  }
);

export default API;