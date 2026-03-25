import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productApi = {
  getAll: () => api.get('/products'),
  getById: (id: number) => api.get(`/products/${id}`),
  create: (data: any) => api.post('/products', data),
  update: (id: number, data: any) => api.put(`/products/${id}`, data),
  delete: (id: number) => api.delete(`/products/${id}`),
};

export const inventoryApi = {
  getAll: () => api.get('/inventory'),
  update: (id: number, data: any) => api.patch(`/inventory/${id}`, data),
};

export const orderApi = {
  getAll: () => api.get('/orders'),
  create: (data: any) => api.post('/orders', data),
  update: (id: number, data: any) => api.patch(`/orders/${id}`, data),
  delete: (id: number) => api.delete(`/orders/${id}`),
};

export const supplierApi = {
  getAll: () => api.get('/suppliers'),
  create: (data: any) => api.post('/suppliers', data),
  delete: (id: number) => api.delete(`/suppliers/${id}`),
  getAllPOs: () => api.get('/suppliers/pos'),
  createPO: (data: any) => api.post('/suppliers/pos', data),
  updatePOStatus: (id: number, status: string) => api.patch(`/suppliers/pos/${id}`, { status }),
  reportDamage: (poId: number) => api.post(`/suppliers/pos/${poId}/report-damage`),
  deletePO: (id: number) => api.delete(`/suppliers/pos/${id}`),
};

export const capacityApi = {
  getAll: () => api.get('/capacity'),
  update: (id: number, data: any) => api.put(`/capacity/${id}`, data),
};

export const alertApi = {
  getAll: (params: any = {}) => api.get('/alerts', { params }),
  updateStatus: (id: number, status: string) => api.patch(`/alerts/${id}`, { status }),
};

export const recommendationApi = {
  getAll: (params: any = {}) => api.get('/recommendations', { params }),
  updateStatus: (id: number, status: string) => api.patch(`/recommendations/${id}`, { status }),
  approve: (id: number) => api.post(`/recommendations/${id}/approve`),
};

export const engineApi = {
  run: () => api.post('/engine/run'),
  getProjections: (productId: number) => api.get(`/engine/projections/${productId}`),
};

export const trustApi = {
  getEscrow: () => api.get('/trust/escrow'),
  holdPayment: (data: any) => api.post('/trust/escrow/hold', data),
  generateQR: (orderId: number) => api.post('/trust/shipment/generate-qr', { order_id: orderId }),
  verifyDelivery: (data: any) => api.post('/trust/shipment/verify', data),
  getHistory: (supplierId?: number) => api.get('/trust/history', { params: { supplier_id: supplierId } }),
  getSummary: () => api.get('/trust/summary'),
};

export default api;
