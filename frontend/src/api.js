import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:4000/api',
  timeout: 8000, // fail quickly if something is wrong
});

export const fetchProducts   = () => api.get('/products').then(r => r.data);
export const getCart         = () => api.get('/cart').then(r => r.data);
export const addToCart       = (productId, qty=1) => api.post('/cart', { productId, qty });
export const removeCartItem  = (id) => api.delete(`/cart/${id}`);
export const checkout        = (payload) => api.post('/checkout', payload).then(r => r.data);
