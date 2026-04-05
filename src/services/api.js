// src/services/api.js
// Central API connector — all requests go through here

const BASE_URL = 'https://poultrybriz-server.onrender.com/api';

// ── Helper: get auth headers ──
const authHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('token')}`,
});

// ── Helper: generic fetch wrapper ──
const request = async (path, method = 'GET', body = null) => {
  const options = {
    method,
    headers: authHeaders(),
  };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${BASE_URL}${path}`, options);
  const data = await res.json();
  return data;
};

// ─── AUTH ──────────────────────────────────────────────
export const authAPI = {
  signup: (body) =>
    fetch(`${BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then((r) => r.json()),

  login: (body) =>
    fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then((r) => r.json()),

  getMe: () => request('/auth/me'),
};

// ─── DASHBOARD ─────────────────────────────────────────
export const dashboardAPI = {
  get: () => request('/dashboard'),
};

// ─── FLOCK PROFILE ─────────────────────────────────────
export const flockAPI = {
  getAll: ()         => request('/flock'),
  create: (data)     => request('/flock', 'POST', data),
  update: (id, data) => request(`/flock/${id}`, 'PUT', data),
  remove: (id)       => request(`/flock/${id}`, 'DELETE'),
};

// ─── EGG HARVEST ───────────────────────────────────────
export const eggAPI = {
  getAll: ()         => request('/eggs'),
  create: (data)     => request('/eggs', 'POST', data),
  update: (id, data) => request(`/eggs/${id}`, 'PUT', data),
  remove: (id)       => request(`/eggs/${id}`, 'DELETE'),
};

// ─── HEALTH RECORD ─────────────────────────────────────
export const healthAPI = {
  getAll: ()         => request('/health-records'),
  create: (data)     => request('/health-records', 'POST', data),
  update: (id, data) => request(`/health-records/${id}`, 'PUT', data),
  remove: (id)       => request(`/health-records/${id}`, 'DELETE'),
};

// ─── MORTALITY RECORD ──────────────────────────────────
export const mortalityAPI = {
  getAll: ()         => request('/mortality-records'),
  create: (data)     => request('/mortality-records', 'POST', data),
  update: (id, data) => request(`/mortality-records/${id}`, 'PUT', data),
  remove: (id)       => request(`/mortality-records/${id}`, 'DELETE'),
};

// ─── FEED STOCK ────────────────────────────────────────
export const feedAPI = {
  getAll: ()         => request('/feed'),
  create: (data)     => request('/feed', 'POST', data),
  update: (id, data) => request(`/feed/${id}`, 'PUT', data),
  remove: (id)       => request(`/feed/${id}`, 'DELETE'),
};

// ─── FEED CONSUMPTION ──────────────────────────────────
export const feedConsumptionAPI = {
  getAll: ()         => request('/feed-consumption'),
  create: (data)     => request('/feed-consumption', 'POST', data),
  update: (id, data) => request(`/feed-consumption/${id}`, 'PUT', data),
  remove: (id)       => request(`/feed-consumption/${id}`, 'DELETE'),
};

// ─── EQUIPMENT ─────────────────────────────────────────
export const equipmentAPI = {
  getAll: ()         => request('/equipment'),
  create: (data)     => request('/equipment', 'POST', data),
  update: (id, data) => request(`/equipment/${id}`, 'PUT', data),
  remove: (id)       => request(`/equipment/${id}`, 'DELETE'),
};

// ─── SALES RECORD ──────────────────────────────────────
export const salesAPI = {
  getAll: ()         => request('/sales'),
  create: (data)     => request('/sales', 'POST', data),
  update: (id, data) => request(`/sales/${id}`, 'PUT', data),
  remove: (id)       => request(`/sales/${id}`, 'DELETE'),
};

// ─── EXPENSES RECORD ───────────────────────────────────
export const expensesAPI = {
  getAll: ()         => request('/expenses'),
  create: (data)     => request('/expenses', 'POST', data),
  update: (id, data) => request(`/expenses/${id}`, 'PUT', data),
  remove: (id)       => request(`/expenses/${id}`, 'DELETE'),
};

// ─── TASKS ─────────────────────────────────────────────
export const taskAPI = {
  getAll: ()         => request('/tasks'),
  create: (data)     => request('/tasks', 'POST', data),
  update: (id, data) => request(`/tasks/${id}`, 'PUT', data),
  remove: (id)       => request(`/tasks/${id}`, 'DELETE'),
};