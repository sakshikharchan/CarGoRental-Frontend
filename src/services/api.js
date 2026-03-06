

const BASE_URL = 'http://localhost:8080/api';


export const getCarImageUrl = (imageUrl) => {
  if (!imageUrl) return null;
  // Already a full URL (http/https or blob)
  if (imageUrl.startsWith('http') || imageUrl.startsWith('blob')) return imageUrl;
  // Already a Pinterest/external URL with path
  if (imageUrl.startsWith('/')) return `http://localhost:8080${imageUrl}`;
  // Just a filename - build full backend URL
  return `${BASE_URL}/cars/images/${imageUrl}`;
};

const getToken = () => localStorage.getItem('accessToken');

const authHeaders = () => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
});

const publicHeaders = () => ({ 'Content-Type': 'application/json' });

// ✅ FIX: Handle empty responses (204 No Content) and non-JSON gracefully
const handleResponse = async (res) => {
  const contentType = res.headers.get('content-type');
  const hasJson = contentType && contentType.includes('application/json');

  if (!res.ok) {
    if (hasJson) {
      const data = await res.json();
      throw new Error(data.message || `Request failed: ${res.status}`);
    }
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }

  // 204 No Content or empty body
  if (res.status === 204 || res.headers.get('content-length') === '0') {
    return { success: true, data: null };
  }

  if (hasJson) {
    return res.json();
  }

  // Fallback: try JSON, if it fails return success wrapper
  try {
    const text = await res.text();
    if (!text || text.trim() === '') return { success: true, data: null };
    return JSON.parse(text);
  } catch {
    return { success: true, data: null };
  }
};

// ─── Auth ──────────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (body) =>
    fetch(`${BASE_URL}/auth/register`, {
      method: 'POST', headers: publicHeaders(), body: JSON.stringify(body)
    }).then(handleResponse),

  login: (body) =>
    fetch(`${BASE_URL}/auth/login`, {
      method: 'POST', headers: publicHeaders(), body: JSON.stringify(body)
    }).then(handleResponse),

  forgotPassword: (email) =>
    fetch(`${BASE_URL}/auth/forgot-password`, {
      method: 'POST', headers: publicHeaders(), body: JSON.stringify({ email })
    }).then(handleResponse),

  resetPassword: (token, newPassword) =>
    fetch(`${BASE_URL}/auth/reset-password`, {
      method: 'POST', headers: publicHeaders(), body: JSON.stringify({ token, newPassword })
    }).then(handleResponse),
};

// ─── Cars ──────────────────────────────────────────────────────────────────────
export const carsAPI = {
  getAll: (page = 0, size = 10) =>
    fetch(`${BASE_URL}/cars?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getAvailable: (page = 0, size = 12) =>
    fetch(`${BASE_URL}/cars/available?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getById: (id) =>
    fetch(`${BASE_URL}/cars/${id}`, { headers: authHeaders() }).then(handleResponse),
  search: (params) => {
    const q = new URLSearchParams(params).toString();
    return fetch(`${BASE_URL}/cars/search?${q}`, { headers: authHeaders() }).then(handleResponse);
  },
  getByVendor: (vendorId, page = 0, size = 10) =>
    fetch(`${BASE_URL}/cars/vendor/${vendorId}?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  add: (body) =>
    fetch(`${BASE_URL}/cars`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  update: (id, body) =>
    fetch(`${BASE_URL}/cars/${id}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  delete: (id) =>
    fetch(`${BASE_URL}/cars/${id}`, { method: 'DELETE', headers: authHeaders() }).then(handleResponse),
  toggleAvailability: (id, available) =>
    fetch(`${BASE_URL}/cars/${id}/availability?available=${available}`, { method: 'PATCH', headers: authHeaders() }).then(handleResponse),
};

// ─── Categories ────────────────────────────────────────────────────────────────
export const categoriesAPI = {
  getAll: () => fetch(`${BASE_URL}/categories`, { headers: authHeaders() }).then(handleResponse),
  getById: (id) => fetch(`${BASE_URL}/categories/${id}`, { headers: authHeaders() }).then(handleResponse),
  create: (body) =>
    fetch(`${BASE_URL}/categories`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  update: (id, body) =>
    fetch(`${BASE_URL}/categories/${id}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  delete: (id) =>
    fetch(`${BASE_URL}/categories/${id}`, { method: 'DELETE', headers: authHeaders() }).then(handleResponse),
};

// ─── Bookings ──────────────────────────────────────────────────────────────────
export const bookingsAPI = {
  // ✅ FIX: Ensure dates are always sent as "YYYY-MM-DD" strings
  create: (body) => {
    const formatted = {
      ...body,
      pickupDate: body.pickupDate instanceof Date
        ? body.pickupDate.toISOString().split('T')[0]
        : body.pickupDate,
      returnDate: body.returnDate instanceof Date
        ? body.returnDate.toISOString().split('T')[0]
        : body.returnDate,
    };
    return fetch(`${BASE_URL}/bookings`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(formatted),
    }).then(handleResponse);
  },
  getAll: (page = 0, size = 10) =>
    fetch(`${BASE_URL}/bookings?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getByStatus: (status, page = 0, size = 10) =>
    fetch(`${BASE_URL}/bookings/status/${status}?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getMy: (page = 0, size = 10) =>
    fetch(`${BASE_URL}/bookings/my?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getById: (id) =>
    fetch(`${BASE_URL}/bookings/${id}`, { headers: authHeaders() }).then(handleResponse),
  track: (bookingNumber) =>
    fetch(`${BASE_URL}/bookings/track/${bookingNumber}`, { headers: authHeaders() }).then(handleResponse),
  updateStatus: (id, status) =>
    fetch(`${BASE_URL}/bookings/${id}/status?status=${status}`, { method: 'PATCH', headers: authHeaders() }).then(handleResponse),
  cancel: (id) =>
    fetch(`${BASE_URL}/bookings/${id}/cancel`, { method: 'PATCH', headers: authHeaders() }).then(handleResponse),
  getCostPreview: (params) =>
    fetch(`${BASE_URL}/bookings/cost-preview`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(params),
    }).then(handleResponse),
  getCostPreviewGet: (params) => {
    const q = new URLSearchParams(params).toString();
    return fetch(`${BASE_URL}/bookings/cost-preview?${q}`, { headers: authHeaders() }).then(handleResponse);
  },
};

// ─── Payments ──────────────────────────────────────────────────────────────────
export const paymentsAPI = {
  process: (bookingId, paymentMethod = 'CASH') =>
    fetch(`${BASE_URL}/payments/process/${bookingId}?paymentMethod=${paymentMethod}`, { method: 'POST', headers: authHeaders() }).then(handleResponse),
  getAll: (page = 0, size = 10) =>
    fetch(`${BASE_URL}/payments?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getByBooking: (bookingId) =>
    fetch(`${BASE_URL}/payments/booking/${bookingId}`, { headers: authHeaders() }).then(handleResponse),
  refund: (paymentId) =>
    fetch(`${BASE_URL}/payments/${paymentId}/refund`, { method: 'POST', headers: authHeaders() }).then(handleResponse),
};

// ─── Drivers ───────────────────────────────────────────────────────────────────
export const driversAPI = {
  getAll: (page = 0, size = 10) =>
    fetch(`${BASE_URL}/drivers?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getAvailable: (page = 0, size = 10) =>
    fetch(`${BASE_URL}/drivers/available?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getById: (id) =>
    fetch(`${BASE_URL}/drivers/${id}`, { headers: authHeaders() }).then(handleResponse),
  getByVendor: (vendorId, page = 0, size = 10) =>
    fetch(`${BASE_URL}/drivers/vendor/${vendorId}?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  add: (body) =>
    fetch(`${BASE_URL}/drivers`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  toggleAvailability: (id, available) =>
    fetch(`${BASE_URL}/drivers/${id}/availability?available=${available}`, { method: 'PATCH', headers: authHeaders() }).then(handleResponse),
};

// ─── Vendors ───────────────────────────────────────────────────────────────────
export const vendorsAPI = {
  getAll: (page = 0, size = 10) =>
    fetch(`${BASE_URL}/vendors?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getById: (id) =>
    fetch(`${BASE_URL}/vendors/${id}`, { headers: authHeaders() }).then(handleResponse),
  getPending: (page = 0, size = 10) =>
    fetch(`${BASE_URL}/vendors/pending?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  register: (body) =>
    fetch(`${BASE_URL}/vendors`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  update: (id, body) =>
    fetch(`${BASE_URL}/vendors/${id}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  approve: (id, approved) =>
    fetch(`${BASE_URL}/vendors/${id}/approve?approved=${approved}`, { method: 'PATCH', headers: authHeaders() }).then(handleResponse),
};

// ─── Reviews ───────────────────────────────────────────────────────────────────
export const reviewsAPI = {
  add: (body) =>
    fetch(`${BASE_URL}/reviews`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  getAll: (page = 0, size = 10) =>
    fetch(`${BASE_URL}/reviews?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getByCar: (carId, page = 0, size = 10) =>
    fetch(`${BASE_URL}/reviews/car/${carId}?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getAvgRating: (carId) =>
    fetch(`${BASE_URL}/reviews/car/${carId}/rating`, { headers: authHeaders() }).then(handleResponse),
};

// ─── Dashboard ─────────────────────────────────────────────────────────────────
export const dashboardAPI = {
  getStats: () =>
    fetch(`${BASE_URL}/dashboard/stats`, { headers: authHeaders() }).then(handleResponse),
};

// ─── Admin ────────────────────────────────────────────────────────────────────
export const adminAPI = {
  getOverview: () =>
    fetch(`${BASE_URL}/admin/overview`, { headers: authHeaders() }).then(handleResponse),
  getAuditLogs: (page = 0, size = 20, filters = {}) => {
    const params = new URLSearchParams({ page, size });
    if (filters.action) params.append('action', filters.action);
    if (filters.userId) params.append('userId', filters.userId);
    if (filters.dateFrom) params.append('dateFrom', filters.dateFrom);
    if (filters.dateTo) params.append('dateTo', filters.dateTo);
    return fetch(`${BASE_URL}/admin/audit-logs?${params}`, { headers: authHeaders() }).then(handleResponse);
  },
  getUsers: (page = 0, size = 10, search = '', role = '') =>
    fetch(`${BASE_URL}/admin/users?page=${page}&size=${size}&search=${search}&role=${role}`, { headers: authHeaders() }).then(handleResponse),
  toggleUserActive: (id) =>
    fetch(`${BASE_URL}/admin/users/${id}/toggle-active`, { method: 'PATCH', headers: authHeaders() }).then(handleResponse),
  resetPassword: (id, newPassword) =>
    fetch(`${BASE_URL}/admin/users/${id}/reset-password`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify({ newPassword }) }).then(handleResponse),
  changeRole: (id, roleName) =>
    fetch(`${BASE_URL}/admin/users/${id}/role`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify({ roleName }) }).then(handleResponse),
  approveVendor: (id, approved) =>
    fetch(`${BASE_URL}/admin/vendors/${id}/approve?approved=${approved}`, { method: 'PATCH', headers: authHeaders() }).then(handleResponse),
};

// ─── Notifications ─────────────────────────────────────────────────────────────
export const notificationsAPI = {
  getAll: (page = 0, size = 20) =>
    fetch(`${BASE_URL}/notifications?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getUnreadCount: () =>
    fetch(`${BASE_URL}/notifications/unread-count`, { headers: authHeaders() }).then(handleResponse),
  markAllRead: () =>
    fetch(`${BASE_URL}/notifications/mark-all-read`, { method: 'PATCH', headers: authHeaders() }).then(handleResponse),
  markRead: (id) =>
    fetch(`${BASE_URL}/notifications/${id}/read`, { method: 'PATCH', headers: authHeaders() }).then(handleResponse),
};

// ─── Coupons ───────────────────────────────────────────────────────────────────
export const couponsAPI = {
  getAll: () =>
    fetch(`${BASE_URL}/coupons`, { headers: authHeaders() }).then(handleResponse),
  create: (body) =>
    fetch(`${BASE_URL}/coupons`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  validate: (code, amount) =>
    fetch(`${BASE_URL}/coupons/validate?code=${code}&amount=${amount}`, { method: 'POST', headers: authHeaders() }).then(handleResponse),
  toggle: (id, active) =>
    fetch(`${BASE_URL}/coupons/${id}/toggle?active=${active}`, { method: 'PATCH', headers: authHeaders() }).then(handleResponse),
};

export const trustScoreAPI = {
  getMyScore: () =>
    fetch(`${BASE_URL}/trust-score/me`, { headers: authHeaders() }).then(handleResponse),
  getMyHistory: (page = 0, size = 20) =>
    fetch(`${BASE_URL}/trust-score/me/history?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getUserScore: (userId) =>
    fetch(`${BASE_URL}/trust-score/user/${userId}`, { headers: authHeaders() }).then(handleResponse),
  recalculate: (userId) =>
    fetch(`${BASE_URL}/trust-score/user/${userId}/recalculate`, { method: 'POST', headers: authHeaders() }).then(handleResponse),
  getAll: (page = 0, size = 20) =>
    fetch(`${BASE_URL}/trust-score/all?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  recordEvent: (userId, eventType, detail = '', bookingId = null) => {
    const params = new URLSearchParams({ eventType });
    if (detail) params.append('detail', detail);
    if (bookingId) params.append('bookingId', bookingId);
    return fetch(`${BASE_URL}/trust-score/user/${userId}/event?${params}`, {
      method: 'POST', headers: authHeaders(),
    }).then(handleResponse);
  },
};

export const costConfigAPI = {
  getStateTaxes: () =>
    fetch(`${BASE_URL}/cost-config/taxes`, { headers: authHeaders() }).then(handleResponse),
  updateStateTax: (stateCode, stateName, taxRate) =>
    fetch(`${BASE_URL}/cost-config/taxes/${stateCode}?stateName=${stateName}&taxRate=${taxRate}`, {
      method: 'PUT', headers: authHeaders(),
    }).then(handleResponse),
  getInsurancePlans: (categoryId = null) => {
    const q = categoryId ? `?categoryId=${categoryId}` : '';
    return fetch(`${BASE_URL}/cost-config/insurance${q}`, { headers: authHeaders() }).then(handleResponse);
  },
  upsertTollRoute: (fromCity, toCity, estimatedToll, distanceKm = null) => {
    const params = new URLSearchParams({ fromCity, toCity, estimatedToll });
    if (distanceKm) params.append('distanceKm', distanceKm);
    return fetch(`${BASE_URL}/cost-config/toll-routes?${params}`, {
      method: 'POST', headers: authHeaders(),
    }).then(handleResponse);
  },
};

export const damageReportsAPI = {
  create: (report) =>
    fetch(`${BASE_URL}/damage-reports`, {
      method: 'POST', headers: authHeaders(), body: JSON.stringify(report),
    }).then(handleResponse),
  getAll: (page = 0, size = 20) =>
    fetch(`${BASE_URL}/damage-reports?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getByBooking: (bookingId) =>
    fetch(`${BASE_URL}/damage-reports/booking/${bookingId}`, { headers: authHeaders() }).then(handleResponse),
  updateStatus: (id, status) =>
    fetch(`${BASE_URL}/damage-reports/${id}/status?status=${status}`, {
      method: 'PATCH', headers: authHeaders(),
    }).then(handleResponse),
};
// ─── Vendor Dashboard APIs ──────────────────────────────────────────────────
export const vendorAPI = {
  getProfile: () =>
    fetch(`${BASE_URL}/vendor/profile`, { headers: authHeaders() }).then(handleResponse),
  getRevenue: () =>
    fetch(`${BASE_URL}/vendor/revenue`, { headers: authHeaders() }).then(handleResponse),
  getFleet: (page = 0, size = 10) =>
    fetch(`${BASE_URL}/vendor/fleet?page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  getBookings: (page = 0, size = 10, status = '') =>
    fetch(`${BASE_URL}/vendor/bookings?page=${page}&size=${size}&status=${status}`, { headers: authHeaders() }).then(handleResponse),
  approveBooking: (id, approved) =>
    fetch(`${BASE_URL}/vendor/bookings/${id}/approve?approved=${approved}`, { method: 'PATCH', headers: authHeaders() }).then(handleResponse),
  assignDriver: (id, driverId) =>
    fetch(`${BASE_URL}/vendor/bookings/${id}/assign-driver`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify({ driverId }) }).then(handleResponse),
  getDrivers: () =>
    fetch(`${BASE_URL}/vendor/drivers`, { headers: authHeaders() }).then(handleResponse),
  getPayouts: () =>
    fetch(`${BASE_URL}/vendor/payouts`, { headers: authHeaders() }).then(handleResponse),
  getDisputes: () =>
    fetch(`${BASE_URL}/vendor/disputes`, { headers: authHeaders() }).then(handleResponse),
  getDamageReports: () =>
    fetch(`${BASE_URL}/vendor/damage-reports`, { headers: authHeaders() }).then(handleResponse),
  reportDamage: (body) =>
    fetch(`${BASE_URL}/vendor/damage-reports`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
};

// ─── Customer APIs ──────────────────────────────────────────────────────────
export const customerAPI = {
  getProfile: () =>
    fetch(`${BASE_URL}/customer/profile`, { headers: authHeaders() }).then(handleResponse),
  updateProfile: (body) =>
    fetch(`${BASE_URL}/customer/profile`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  getDashboard: () =>
    fetch(`${BASE_URL}/customer/dashboard`, { headers: authHeaders() }).then(handleResponse),
  getBookings: (page = 0, size = 10, status = '') =>
    fetch(`${BASE_URL}/customer/bookings?page=${page}&size=${size}&status=${status}`, { headers: authHeaders() }).then(handleResponse),
  getBookingDetail: (id) =>
    fetch(`${BASE_URL}/customer/bookings/${id}`, { headers: authHeaders() }).then(handleResponse),
  submitLicense: (body) =>
    fetch(`${BASE_URL}/customer/license/submit`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  getLicenseStatus: () =>
    fetch(`${BASE_URL}/customer/license/status`, { headers: authHeaders() }).then(handleResponse),
  cancelBooking: (id) =>
    fetch(`${BASE_URL}/customer/bookings/${id}/cancel`, { method: 'POST', headers: authHeaders() }).then(handleResponse),
  raiseDispute: (body) =>
    fetch(`${BASE_URL}/customer/disputes`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  getDisputes: () =>
    fetch(`${BASE_URL}/customer/disputes`, { headers: authHeaders() }).then(handleResponse),
};

// ─── Driver APIs ────────────────────────────────────────────────────────────
export const driverAPI = {
  getProfile: () =>
    fetch(`${BASE_URL}/driver/profile`, { headers: authHeaders() }).then(handleResponse),
  setAvailability: (available) =>
    fetch(`${BASE_URL}/driver/availability?available=${available}`, { method: 'PATCH', headers: authHeaders() }).then(handleResponse),
  getTrips: (page = 0, size = 10, status = '') =>
    fetch(`${BASE_URL}/driver/trips?page=${page}&size=${size}&status=${status}`, { headers: authHeaders() }).then(handleResponse),
  getCurrentTrip: () =>
    fetch(`${BASE_URL}/driver/trips/current`, { headers: authHeaders() }).then(handleResponse),
  startTrip: (id, body) =>
    fetch(`${BASE_URL}/driver/trips/${id}/start`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  completeTrip: (id, body) =>
    fetch(`${BASE_URL}/driver/trips/${id}/complete`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  reportDamage: (body) =>
    fetch(`${BASE_URL}/driver/damage-report`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  getDamageReports: () =>
    fetch(`${BASE_URL}/driver/damage-reports`, { headers: authHeaders() }).then(handleResponse),
  getStats: () =>
    fetch(`${BASE_URL}/driver/stats`, { headers: authHeaders() }).then(handleResponse),
};

// ─── Extended Admin APIs ─────────────────────────────────────────────────────
export const adminExtAPI = {
  getVendors: (page = 0, size = 10, approved = '') =>
    fetch(`${BASE_URL}/admin/vendors?page=${page}&size=${size}&approved=${approved}`, { headers: authHeaders() }).then(handleResponse),
  getPayouts: (page = 0, size = 10, status = '') =>
    fetch(`${BASE_URL}/admin/payouts?page=${page}&size=${size}&status=${status}`, { headers: authHeaders() }).then(handleResponse),
  generatePayout: (vendorId, body) =>
    fetch(`${BASE_URL}/admin/payouts/generate/${vendorId}`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  processPayout: (id, body) =>
    fetch(`${BASE_URL}/admin/payouts/${id}/process`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  getDisputes: (page = 0, size = 10, status = '') =>
    fetch(`${BASE_URL}/admin/disputes?page=${page}&size=${size}&status=${status}`, { headers: authHeaders() }).then(handleResponse),
  resolveDispute: (id, body) =>
    fetch(`${BASE_URL}/admin/disputes/${id}/resolve`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  getLicenses: (status = '', page = 0, size = 20) =>
    fetch(`${BASE_URL}/admin/licenses?status=${status}&page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  verifyLicense: (id, body) =>
    fetch(`${BASE_URL}/admin/licenses/${id}/verify`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  getDamageReports: (status = '', page = 0, size = 20) =>
    fetch(`${BASE_URL}/admin/damage-reports?status=${status}&page=${page}&size=${size}`, { headers: authHeaders() }).then(handleResponse),
  updateDamageReport: (id, body) =>
    fetch(`${BASE_URL}/admin/damage-reports/${id}`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify(body) }).then(handleResponse),
  getReportSummary: () =>
    fetch(`${BASE_URL}/admin/reports/summary`, { headers: authHeaders() }).then(handleResponse),
  getSuspiciousUsers: () =>
    fetch(`${BASE_URL}/admin/fraud/suspicious-users`, { headers: authHeaders() }).then(handleResponse),
  getPaymentFailures: () =>
    fetch(`${BASE_URL}/admin/fraud/payment-failures`, { headers: authHeaders() }).then(handleResponse),
};

// ─────────────────────────────────────────────────────────────────────────────
// ADD THIS BLOCK at the very END of your existing api.js file
// (after the last closing `};` of adminAPI)
// ─────────────────────────────────────────────────────────────────────────────

// ─── Razorpay ─────────────────────────────────────────────────────────────────
export const razorpayAPI = {
  // STEP 1: Create order → get razorpayOrderId + keyId from backend
  createOrder: (bookingId) =>
    fetch(`${BASE_URL}/razorpay/create-order`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ bookingId }),
    }).then(handleResponse),

  // STEP 2: Verify payment signature after checkout completes
  verify: (body) =>
    fetch(`${BASE_URL}/razorpay/verify`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(body),
    }).then(handleResponse),
};