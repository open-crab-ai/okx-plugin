import { buildHeaders } from './auth.js';

export async function request(config, method, path, params = {}, body = null) {
  let url = config.baseUrl + path;
  if (method === 'GET' && Object.keys(params).length > 0) {
    const filtered = Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '');
    if (filtered.length > 0) {
      url += '?' + new URLSearchParams(filtered).toString();
    }
  }

  const requestPath = new URL(url).pathname + (new URL(url).search || '');
  const bodyStr = body ? JSON.stringify(body) : '';
  const headers = buildHeaders(method, requestPath, bodyStr, config);

  const fetchOpts = { method, headers };
  if (body && method === 'POST') {
    fetchOpts.body = bodyStr;
  }

  const resp = await fetch(url, fetchOpts);
  const data = await resp.json();
  return data;
}

export async function get(config, path, params = {}) {
  return request(config, 'GET', path, params);
}

export async function post(config, path, body = {}) {
  return request(config, 'POST', path, {}, body);
}

export function output(data) {
  console.log(JSON.stringify(data, null, 2));
}
