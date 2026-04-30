import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  headers: { 'Content-Type': 'application/json' },
});

export const predictCancer = (data) => api.post('/predict/cancer', data);
export const predictDiabetes = (data) => api.post('/predict/diabetes', data);
export const predictHeart = (data) => api.post('/predict/heart', data);
export const predictKidney = (data) => api.post('/predict/kidney', data);
export const predictLiver = (data) => api.post('/predict/liver', data);
export const predictParkinsons = (data) => api.post('/predict/parkinsons', data);

export default api;