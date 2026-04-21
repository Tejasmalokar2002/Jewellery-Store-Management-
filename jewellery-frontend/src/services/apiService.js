import api from './api';

export const authService = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data.data; // Extracts AuthResponse from ApiResponse
  },
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data.data; // Extracts User from ApiResponse
  },
};

export const productService = {
  getAllProducts: async (params) => {
    const response = await api.get('/products', { params });
    return response.data.data; // Extracts Page<ProductDTO> from ApiResponse
  },
  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data.data; // Extracts ProductDTO from ApiResponse
  },
  getProductBySlug: async (slug) => {
    const response = await api.get(`/products/slug/${slug}`);
    return response.data.data; // Extracts ProductDTO from ApiResponse
  },
  createProduct: async (productData) => {
    const response = await api.post('/products', productData);
    return response.data.data;
  },
  updateProduct: async (id, productData) => {
    const response = await api.put(`/products/${id}`, productData);
    return response.data.data;
  },
  deleteProduct: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data.data;
  },
};

export const categoryService = {
  getAllCategories: async () => {
    const response = await api.get('/categories');
    return response.data.data; // Extracts List<CategoryDTO> from ApiResponse
  },
  createCategory: async (categoryData) => {
    const response = await api.post('/categories', categoryData);
    return response.data.data;
  },
  updateCategory: async (id, categoryData) => {
    const response = await api.put(`/categories/${id}`, categoryData);
    return response.data.data;
  },
  deleteCategory: async (id) => {
    const response = await api.delete(`/categories/${id}`);
    return response.data.data;
  },
};

export const cartService = {
  getCart: async () => {
    const response = await api.get('/cart');
    return response.data.data;
  },
  addToCart: async (cartItem) => {
    const response = await api.post('/cart/add', cartItem);
    return response.data.data;
  },
  updateCart: async (cartItem) => {
    const response = await api.put('/cart/update', cartItem);
    return response.data.data;
  },
  removeFromCart: async (id) => {
    const response = await api.delete(`/cart/${id}`);
    return response.data.data;
  },
};

export const orderService = {
  createOrder: async (orderData) => {
    const response = await api.post('/orders', orderData);
    return response.data.data;
  },
  getMyOrders: async () => {
    const response = await api.get('/orders');
    return response.data.data;
  },
  getAllOrders: async () => {
    const response = await api.get('/admin/orders');
    return response.data.data;
  },
  updateOrderStatus: async (id, status) => {
    const response = await api.put(`/admin/orders/${id}/status`, status, {
      headers: { 'Content-Type': 'text/plain' }
    });
    return response.data.data;
  },
};

export const adminService = {
  getDashboardStats: async () => {
    const response = await api.get('/admin/dashboard');
    return response.data.data;
  },
  getAllCustomers: async () => {
    const response = await api.get('/customers');
    return response.data.data;
  },
  getAllOffers: async () => {
    const response = await api.get('/admin/offers');
    return response.data.data;
  },
  createOffer: async (offerData) => {
    const response = await api.post('/admin/offers', offerData);
    return response.data.data;
  },
  updateOffer: async (id, offerData) => {
    const response = await api.put(`/admin/offers/${id}`, offerData);
    return response.data.data;
  },
  deleteOffer: async (id) => {
    const response = await api.delete(`/admin/offers/${id}`);
    return response.data.data;
  },
};

export const addressService = {
  getAddresses: async () => {
    const response = await api.get('/addresses');
    return response.data.data;
  },
  createAddress: async (addressData) => {
    const response = await api.post('/addresses', addressData);
    return response.data.data;
  },
  updateAddress: async (id, addressData) => {
    const response = await api.put(`/addresses/${id}`, addressData);
    return response.data.data;
  },
  deleteAddress: async (id) => {
    const response = await api.delete(`/addresses/${id}`);
    return response.data.data;
  },
  setAsDefault: async (id) => {
    const response = await api.put(`/addresses/${id}/default`);
    return response.data.data;
  },
};

export const wishlistService = {
  getWishlist: async () => {
    const response = await api.get('/wishlist');
    return response.data.data;
  },
  addToWishlist: async (productId) => {
    const response = await api.post(`/wishlist/${productId}`);
    return response.data.data;
  },
  removeFromWishlist: async (productId) => {
    const response = await api.delete(`/wishlist/${productId}`);
    return response.data.data;
  },
};

export const paymentService = {
  processPayment: async (paymentData) => {
    const response = await api.post('/payments/process', paymentData);
    return response.data.data;
  },
  getPaymentMethods: async () => {
    const response = await api.get('/payments/methods');
    return response.data.data;
  },
};
