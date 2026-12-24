const API = 'http://localhost:5000/api';

export function getUserId() {
  return localStorage.getItem('userId') || '';
}

export function setUserId(id) {
  return localStorage.setItem('userId', id);
}

export function clearUserId() {
  localStorage.removeItem('userId');
}

export async function apiFetch(path, options = {}) {
  const userId = getUserId();
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-user-id': userId,
      ...options.headers,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return data;
}
