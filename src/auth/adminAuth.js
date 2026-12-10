/** Login simulado: la comprobación ocurre solo en el navegador. */
export const ADMIN_USER = {
  username: 'alejandro-llanganate',
  email: 'alejandro.llanganate@owasp.org',
  password: 'YacoAdmin2026',
};

const SESSION_KEY = 'yaco-admin-session';

export function readSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data?.username === ADMIN_USER.username) return data;
    return null;
  } catch {
    return null;
  }
}

export function loginAdmin(identity, password) {
  const value = (identity || '').trim().toLowerCase();
  const matchesIdentity =
    value === ADMIN_USER.username || value === ADMIN_USER.email.toLowerCase();
  if (!matchesIdentity || password !== ADMIN_USER.password) {
    return { ok: false };
  }
  const session = {
    username: ADMIN_USER.username,
    email: ADMIN_USER.email,
    at: Date.now(),
  };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { ok: true, session };
}

export function logoutAdmin() {
  sessionStorage.removeItem(SESSION_KEY);
}
