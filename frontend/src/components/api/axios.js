import axios from 'axios';

const API = axios.create({
    // Aapke backend ka base URL
    baseURL: 'http://localhost:5000/api/v1', 
    headers: {
        'Content-Type': 'application/json'
    }
});

// Ye interceptor check karega ki agar localStorage mein token hai, 
// toh use har request ke Header mein add kar dega.
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token'); // Ya jo bhi aapne login ke waqt set kiya ho
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default API;