const apiBase = (import.meta.env.VITE_API_URL?.trim() || '/api').replace(/\/+$/, '');

async function request(path, { method = 'GET', data, signal } = {}) {
  const response = await fetch(`${apiBase}/articles${path}`, {
    method,
    signal,
    headers: data === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: data === undefined ? undefined : JSON.stringify(data),
  });

  if (!response.ok) {
    const error = new Error('記事のリクエストに失敗しました。');
    error.status = response.status;
    throw error;
  }

  if (method !== 'DELETE') return response.json();
}

function articlePath(id) {
  return `/${encodeURIComponent(id)}`;
}

export const articlesApi = {
  list: (signal) => request('', { signal }),
  get: (id, signal) => request(articlePath(id), { signal }),
  create: (data) => request('', { method: 'POST', data }),
  update: (id, data) => request(articlePath(id), { method: 'PATCH', data }),
  remove: (id) => request(articlePath(id), { method: 'DELETE' }),
};
