// Central API client — all calls go through here.
// Set VITE_API_URL in .env (e.g. http://localhost:3001)
const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

function getToken() {
  return localStorage.getItem('bl_token');
}

async function request(method, path, body, opts = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    ...opts,
  });

  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({ error: res.statusText }));
  if (!res.ok) throw Object.assign(new Error(data.error ?? 'Request failed'), { status: res.status, data });
  return data;
}

const get  = (path)        => request('GET',    path);
const post = (path, body)  => request('POST',   path, body);
const patch= (path, body)  => request('PATCH',  path, body);
const put  = (path, body)  => request('PUT',    path, body);
const del  = (path)        => request('DELETE', path);

// ─── Auth ──────────────────────────────────────────────────────────
export const auth = {
  sendOTP:       (email)        => post('/api/auth/send-otp',        { email }),
  verifyOTP:     (email, code)  => post('/api/auth/verify-otp',      { email, code }),
  adminSendOTP:  (email)        => post('/api/auth/admin/send-otp',  { email }),
  adminVerifyOTP:(email, code)  => post('/api/auth/admin/verify-otp',{ email, code }),
  me:            ()             => get('/api/auth/me'),
  onboard:       (handle, displayName) => post('/api/auth/onboard',  { handle, displayName }),
  checkHandle:   (handle)       => get(`/api/auth/check-handle/${handle}`),

  saveToken(token) { localStorage.setItem('bl_token', token); },
  clearToken()     { localStorage.removeItem('bl_token'); },
  isLoggedIn()     { return !!getToken(); },
};

// ─── Profile ───────────────────────────────────────────────────────
export const profiles = {
  getMe:         ()       => get('/api/profiles/me'),
  updateMe:      (data)   => patch('/api/profiles/me', data),
  getPublic:     (handle) => get(`/api/profiles/${handle}`),
  uploadAvatar:  (file) => {
    const form = new FormData();
    form.append('avatar', file);
    return fetch(`${BASE}/api/profiles/me/avatar`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${getToken()}` },
      body: form,
    }).then(r => r.json());
  },
};

// ─── Links ─────────────────────────────────────────────────────────
export const links = {
  list:     ()         => get('/api/links'),
  create:   (data)     => post('/api/links', data),
  update:   (id, data) => patch(`/api/links/${id}`, data),
  remove:   (id)       => del(`/api/links/${id}`),
  reorder:  (order)    => put('/api/links/reorder', { order }),
};

// ─── Analytics ─────────────────────────────────────────────────────
export const analytics = {
  summary:       (period = '7d')   => get(`/api/analytics/summary?period=${period}`),
  exportCSV:     (days = 30)       => get(`/api/analytics/export?days=${days}`),
  emailCaptures: ()                => get('/api/analytics/email-captures'),

  // Public — call from bio page
  trackView:     (handle, referrer) =>
    post('/api/analytics/event', { handle, eventType: 'view', referrer }),
  trackClick:    (handle, linkId)   =>
    post('/api/analytics/event', { handle, linkId, eventType: 'click' }),
  captureEmail:  (handle, linkId, email, name) =>
    post('/api/analytics/email-capture', { handle, linkId, email, name }),
};

// ─── Admin ─────────────────────────────────────────────────────────
export const admin = {
  stats:      ()               => get('/api/admin/stats'),
  users:      (params = {})    => {
    const qs = new URLSearchParams(params).toString();
    return get(`/api/admin/users?${qs}`);
  },
  updateUser: (id, data)       => patch(`/api/admin/users/${id}`, data),
  deleteUser: (id)             => del(`/api/admin/users/${id}`),
};
