const BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';

export async function api(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}/api/${path}`, { headers: { 'Content-Type': 'application/json' }, ...options });
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?');
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.message || `Request failed (${res.status})`);
  return body;
}
