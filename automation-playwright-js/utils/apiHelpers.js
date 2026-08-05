const PORT = process.env.TEST_PORT || 5000;
const BASE = `http://127.0.0.1:${PORT}`;

async function api(method, url, { token, body } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(BASE + url, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined });
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = text; }
  return { status: res.status, data };
}

const login = (email, password) => api('POST', '/api/auth/login', { body: { email, password } });
const register = (u, role = 'passenger') =>
  api('POST', '/api/auth/register', { body: { name: u.name, email: u.email, password: u.password, phone: u.phone, role } });

/** Returns the login payload ({id,name,email,role,token...}) or throws. */
async function loginOrThrow(email, password) {
  const r = await login(email, password);
  if (r.status !== 200) throw new Error(`Login failed for ${email}: ${r.status} ${JSON.stringify(r.data)}`);
  return r.data;
}

module.exports = { BASE, api, login, register, loginOrThrow };
