const getCmsApiBase = () => {
  const envBase = (import.meta.env?.VITE_API_BASE || '').trim();
  if (envBase) return envBase.replace(/\/+$/, '');
  if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    return 'http://localhost:4001';
  }
  return '';
};
const API_BASE = getCmsApiBase();
const TOKEN_KEY = 'zarko_admin_token';

export function getAdminToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || localStorage.getItem('wc_token') || '';
  } catch {
    return '';
  }
}

export function setAdminToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem('wc_token', token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem('wc_token');
    }
  } catch {
    // ignore storage quota errors
  }
}

async function request(path, { method = 'GET', body, isFormData = false, auth = false } = {}) {
  const headers = {};
  if (!isFormData && body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (auth) {
    const token = getAdminToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    credentials: 'include',
    body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
  });

  const text = await res.text();
  let json = {};
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = { message: text };
  }

  if (!res.ok) {
    const message = json?.error || json?.message || `Request failed (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    err.code = json?.code;
    err.details = json?.details;
    throw err;
  }

  return json;
}

// ---------- Public Storefront v1 Endpoints ----------
export const fetchBootstrap = () => request('/api/v1/public/bootstrap');
export const fetchPageBySlug = (slug, preview = false) =>
  request(`/api/v1/public/pages/${encodeURIComponent(slug)}${preview ? '?preview=true' : ''}`);
export const fetchPublicProducts = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/api/v1/public/products${qs ? `?${qs}` : ''}`);
};
export const fetchPublicProductDetail = (id) => request(`/api/v1/public/products/${encodeURIComponent(id)}`);
export const searchPublicCatalog = (q) => request(`/api/v1/public/search?q=${encodeURIComponent(q || '')}`);
export const resolvePublicRedirect = (path) =>
  request(`/api/v1/public/redirects/resolve?path=${encodeURIComponent(path || '')}`);
export const trackSocialClick = (id) => request(`/api/v1/public/social-links/${id}/click`, { method: 'POST' });
export const askAiAssistant = (message) =>
  request('/api/v1/public/ai/chat', { method: 'POST', body: { message } });

// ---------- Admin Auth & Profile ----------
export const adminLoginV1 = async (email, password) => {
  const res = await request('/api/v1/admin/auth/login', {
    method: 'POST',
    body: { email, password },
  });
  if (res?.token) setAdminToken(res.token);
  return res;
};
export const adminMe = () => request('/api/v1/admin/auth/me', { auth: true });
export const adminLogoutV1 = async () => {
  try {
    await request('/api/v1/admin/auth/logout', { method: 'POST', auth: true });
  } catch {
    // clear local token anyway
  }
  setAdminToken('');
};
export const adminUpdateProfile = (body) => request('/api/v1/admin/auth/profile', { method: 'PUT', body, auth: true });
export const adminForgotPassword = (email) =>
  request('/api/v1/admin/auth/forgot-password', { method: 'POST', body: { email } });
export const adminResetPassword = (token, password) =>
  request('/api/v1/admin/auth/reset-password', { method: 'POST', body: { token, password } });

// ---------- Dashboard & Reports ----------
export const adminGetDashboardSummary = () => request('/api/v1/admin/dashboard/summary', { auth: true });
export const adminGetAnalyticsOverview = () => request('/api/v1/admin/analytics/overview', { auth: true });

// ---------- Pages & Sections CMS ----------
export const adminListPages = () => request('/api/v1/admin/pages', { auth: true });
export const adminGetPageDetail = (id) => request(`/api/v1/admin/pages/${id}`, { auth: true });
export const adminCreatePage = (body) => request('/api/v1/admin/pages', { method: 'POST', body, auth: true });
export const adminUpdatePage = (id, body) => request(`/api/v1/admin/pages/${id}`, { method: 'PUT', body, auth: true });
export const adminDeletePage = (id) => request(`/api/v1/admin/pages/${id}`, { method: 'DELETE', auth: true });
export const adminSaveSection = (pageId, body, sectionId = '') =>
  request(
    sectionId ? `/api/v1/admin/pages/${pageId}/sections/${sectionId}` : `/api/v1/admin/pages/${pageId}/sections`,
    { method: sectionId ? 'PUT' : 'POST', body, auth: true },
  );
export const adminReorderSections = (pageId, orderedIds) =>
  request(`/api/v1/admin/pages/${pageId}/sections/reorder`, { method: 'PUT', body: { orderedIds }, auth: true });
export const adminDeleteSection = (pageId, sectionId) =>
  request(`/api/v1/admin/pages/${pageId}/sections/${sectionId}`, { method: 'DELETE', auth: true });
export const adminRestoreRevision = (pageId, revisionId) =>
  request(`/api/v1/admin/pages/${pageId}/revisions/${revisionId}/restore`, { method: 'POST', auth: true });

// ---------- Navigation Menus ----------
export const adminListMenus = () => request('/api/v1/admin/navigation', { auth: true });
export const adminUpdateMenu = (location, body) =>
  request(`/api/v1/admin/navigation/${encodeURIComponent(location)}`, { method: 'PUT', body, auth: true });

// ---------- Categories & Products ----------
export const adminListCategories = () => request('/api/v1/admin/categories', { auth: true });
export const adminCreateCategory = (body) => request('/api/v1/admin/categories', { method: 'POST', body, auth: true });
export const adminUpdateCategory = (id, body) =>
  request(`/api/v1/admin/categories/${id}`, { method: 'PUT', body, auth: true });
export const adminDeleteCategory = (id) =>
  request(`/api/v1/admin/categories/${id}`, { method: 'DELETE', auth: true });

export const adminListProducts = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/api/v1/admin/products${qs ? `?${qs}` : ''}`, { auth: true });
};
export const adminCreateProduct = (body) => request('/api/v1/admin/products', { method: 'POST', body, auth: true });
export const adminUpdateProduct = (id, body) =>
  request(`/api/v1/admin/products/${id}`, { method: 'PUT', body, auth: true });
export const adminDeleteProduct = (id) =>
  request(`/api/v1/admin/products/${id}`, { method: 'DELETE', auth: true });
export const adminBulkProducts = (body) =>
  request('/api/v1/admin/products/bulk', { method: 'POST', body, auth: true });

// ---------- Inquiries CRM ----------
export const adminListInquiries = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/api/v1/admin/inquiries${qs ? `?${qs}` : ''}`, { auth: true });
};
export const adminGetInquiryDetail = (id) => request(`/api/v1/admin/inquiries/${id}`, { auth: true });
export const adminUpdateInquiry = (id, body) =>
  request(`/api/v1/admin/inquiries/${id}`, { method: 'PUT', body, auth: true });
export const adminAddInquiryNote = (id, note) =>
  request(`/api/v1/admin/inquiries/${id}/notes`, { method: 'POST', body: { note }, auth: true });
export const adminDeleteInquiry = (id) =>
  request(`/api/v1/admin/inquiries/${id}`, { method: 'DELETE', auth: true });

// ---------- Cloudinary Media Library ----------
export const adminListMedia = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/api/v1/admin/media${qs ? `?${qs}` : ''}`, { auth: true });
};
export const adminUploadMedia = (files, meta = {}) => {
  const form = new FormData();
  Array.from(files || []).forEach((f) => form.append('files', f));
  if (meta.folder) form.append('folder', meta.folder);
  if (meta.title) form.append('title', meta.title);
  if (meta.altText) form.append('altText', meta.altText);
  if (meta.tags) form.append('tags', meta.tags);
  return request('/api/v1/admin/media/upload', { method: 'POST', body: form, isFormData: true, auth: true });
};
export const adminUpdateMedia = (id, body) =>
  request(`/api/v1/admin/media/${id}`, { method: 'PUT', body, auth: true });
export const adminCheckMediaUsage = (id) => request(`/api/v1/admin/media/${id}/usage`, { auth: true });
export const adminDeleteMedia = (id, force = false) =>
  request(`/api/v1/admin/media/${id}${force ? '?force=true' : ''}`, { method: 'DELETE', auth: true });

// ---------- Social Links ----------
export const adminListSocialLinks = () => request('/api/v1/admin/social-links', { auth: true });
export const adminCreateSocialLink = (body) =>
  request('/api/v1/admin/social-links', { method: 'POST', body, auth: true });
export const adminUpdateSocialLink = (id, body) =>
  request(`/api/v1/admin/social-links/${id}`, { method: 'PUT', body, auth: true });
export const adminDeleteSocialLink = (id) =>
  request(`/api/v1/admin/social-links/${id}`, { method: 'DELETE', auth: true });

// ---------- SEO & Redirects ----------
export const adminGetSeoAudit = () => request('/api/v1/admin/seo/audit', { auth: true });
export const adminListRedirects = () => request('/api/v1/admin/redirects', { auth: true });
export const adminCreateRedirect = (body) =>
  request('/api/v1/admin/redirects', { method: 'POST', body, auth: true });
export const adminUpdateRedirect = (id, body) =>
  request(`/api/v1/admin/redirects/${id}`, { method: 'PUT', body, auth: true });
export const adminDeleteRedirect = (id) =>
  request(`/api/v1/admin/redirects/${id}`, { method: 'DELETE', auth: true });

// ---------- Settings & Home Settings ----------
export const adminGetSettings = () => request('/api/v1/admin/settings', { auth: true });
export const adminUpdateSettings = (body) =>
  request('/api/v1/admin/settings', { method: 'PUT', body, auth: true });
export const adminGetHomeSettings = () => request('/api/v1/admin/home-settings', { auth: true });
export const adminUpdateHomeSettings = (body) =>
  request('/api/v1/admin/home-settings', { method: 'PUT', body, auth: true });

// ---------- Blogs ----------
export const adminListBlogsV1 = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/api/v1/admin/blogs${qs ? `?${qs}` : ''}`, { auth: true });
};
export const adminCreateBlogV1 = (body) => request('/api/v1/admin/blogs', { method: 'POST', body, auth: true });
export const adminUpdateBlogV1 = (id, body) =>
  request(`/api/v1/admin/blogs/${id}`, { method: 'PUT', body, auth: true });
export const adminDeleteBlogV1 = (id) => request(`/api/v1/admin/blogs/${id}`, { method: 'DELETE', auth: true });

// ---------- Users & RBAC ----------
export const adminListUsers = () => request('/api/v1/admin/users', { auth: true });
export const adminCreateUser = (body) => request('/api/v1/admin/users', { method: 'POST', body, auth: true });
export const adminUpdateUser = (id, body) =>
  request(`/api/v1/admin/users/${id}`, { method: 'PUT', body, auth: true });
export const adminDeleteUser = (id) => request(`/api/v1/admin/users/${id}`, { method: 'DELETE', auth: true });
export const adminListRoles = () => request('/api/v1/admin/roles', { auth: true });
export const adminUpsertRole = (body) => request('/api/v1/admin/roles', { method: 'POST', body, auth: true });

// ---------- Logs, Notifications & Backups ----------
export const adminListActivityLogs = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/api/v1/admin/activity-logs${qs ? `?${qs}` : ''}`, { auth: true });
};
export const adminListNotifications = () => request('/api/v1/admin/notifications', { auth: true });
export const adminMarkNotificationRead = (id) =>
  request(`/api/v1/admin/notifications/${id}/read`, { method: 'PUT', auth: true });
export const adminMarkAllNotificationsRead = () =>
  request('/api/v1/admin/notifications/read-all', { method: 'PUT', auth: true });
export const adminListBackups = () => request('/api/v1/admin/backups', { auth: true });
export const adminCreateBackup = (note = '') =>
  request('/api/v1/admin/backups', { method: 'POST', body: { note }, auth: true });

export function getApiBase() {
  return API_BASE;
}
