
function getToken() {
  return localStorage.getItem('gw_token');
}

function getCurrentUser() {
  const raw = localStorage.getItem('gw_user');
  return raw ? JSON.parse(raw) : null;
}

async function apiFetch(endpoint, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}