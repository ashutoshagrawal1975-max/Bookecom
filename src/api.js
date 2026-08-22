const BASE_URL = import.meta.env.VITE_API_URL || '/api';

function getToken() {
  return localStorage.getItem('bv_token') || '';
}

async function request(path, { method = 'GET', body, auth = false, params } = {}) {
  let url = `${BASE_URL}${path}`;
  if (params) {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== '' && v !== null)
    ).toString();
    if (qs) url += `?${qs}`;
  }

  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    throw new Error(
      'Could not reach the Bookecom server. Make sure the backend is running at ' + BASE_URL
    );
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    // no body
  }

  if (!res.ok) {
    const message = (data && data.message) || `Request failed (${res.status})`;
    const error = new Error(message);
    error.status = res.status;
    throw error;
  }

  return data;
}

export const api = {
  // auth
  register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  verifyEmail: (payload) => request('/auth/verify-email', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  forgotPassword: (payload) => request('/auth/forgot-password', { method: 'POST', body: payload }),
  resetPassword: (payload) => request('/auth/reset-password', { method: 'POST', body: payload }),
  me: () => request('/auth/me', { auth: true }),

  // user
  getProfile: () => request('/users/profile', { auth: true }),
  updateProfile: (payload) => request('/users/profile', { method: 'PUT', body: payload, auth: true }),

  // home / catalog
  getHome: () => request('/home'),
  getBooks: () => request('/books'),
  getBook: (id) => request(`/books/${id}`),
  searchBooks: (keyword) => request('/books/search', { params: { keyword } }),
  getBooksByCategory: (genre) => request(`/books/category/${encodeURIComponent(genre)}`),
  getFeaturedBooks: () => request('/books/featured'),
  getTrendingBooks: () => request('/books/trending'),
  getCategories: () => request('/categories'),
  getAuthors: () => request('/authors'),
  getAuthor: (id) => request(`/authors/${id}`),
  getAuthorBooks: (id) => request(`/authors/${id}/books`),
  getBanners: () => request('/banners'),

  // reviews
  getBookReviews: (bookId) => request(`/reviews/${bookId}`),
  addReview: (payload) => request('/reviews', { method: 'POST', body: payload, auth: true }),

  // cart
  getCart: () => request('/cart', { auth: true }),
  addToCart: (bookId, quantity = 1) =>
    request('/cart/add', { method: 'POST', body: { bookId, quantity }, auth: true }),
  updateCartItem: (bookId, quantity) =>
    request('/cart/update', { method: 'PUT', body: { bookId, quantity }, auth: true }),
  removeCartItem: (bookId) => request(`/cart/remove/${bookId}`, { method: 'DELETE', auth: true }),
  clearCart: () => request('/cart/clear', { method: 'DELETE', auth: true }),

  // wishlist
  getWishlist: () => request('/wishlist', { auth: true }),
  addToWishlist: (bookId) => request('/wishlist/add', { method: 'POST', body: { bookId }, auth: true }),
  removeFromWishlist: (bookId) => request(`/wishlist/remove/${bookId}`, { method: 'DELETE', auth: true }),

  // address
  getAddresses: () => request('/address', { auth: true }),
  addAddress: (payload) => request('/address', { method: 'POST', body: payload, auth: true }),
  deleteAddress: (id) => request(`/address/${id}`, { method: 'DELETE', auth: true }),

  // orders
  placeOrder: (payload) => request('/orders/place', { method: 'POST', body: payload, auth: true }),
  getMyOrders: () => request('/orders/my-orders', { auth: true }),
};

export { BASE_URL };
