/**
 * BattleOS — Auth client.
 *
 * Stores the JWT in localStorage and exposes thin wrappers over the auth
 * endpoints. Designed to be imported by the React AuthContext and by any
 * other module that needs to call protected endpoints.
 */

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const STORAGE_KEY = "battleos.token";

export function getToken() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setToken(token) {
  try {
    localStorage.setItem(STORAGE_KEY, token);
  } catch {
    /* ignore */
  }
}

export function clearToken() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

async function readError(res) {
  try {
    const data = await res.json();
    if (typeof data?.detail === "string") return data.detail;
    if (Array.isArray(data?.detail)) {
      return data.detail.map((d) => d?.msg).filter(Boolean).join(" ");
    }
  } catch {
    /* ignore */
  }
  return `Request failed (${res.status})`;
}

export async function loginRequest({ eventCode, username, password }) {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      event_code: eventCode,
      username,
      password,
    }),
  });
  if (!res.ok) throw new Error(await readError(res));
  return res.json(); // { token, user }
}

export async function fetchMe() {
  const token = getToken();
  if (!token) return null;
  const res = await fetch(`${API}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) {
    clearToken();
    return null;
  }
  if (!res.ok) throw new Error(await readError(res));
  return res.json(); // user object
}

/**
 * Map a role to its default landing route.
 */
export function routeForRole(role) {
  switch (role) {
    case "admin":        return "/admin";
    case "registration": return "/registration";
    case "judge":        return "/judge";
    case "emcee":        return "/emcee";
    default:             return "/login";
  }
}
