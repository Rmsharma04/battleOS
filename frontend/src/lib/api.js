/**
 * Thin authenticated fetch helper for BattleOS API calls.
 */
import { clearToken, getToken } from "@/lib/auth";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API_BASE = `${BACKEND_URL}/api`;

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

export async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (res.status === 401) {
    clearToken();
    throw new Error("Session expired. Please sign in again.");
  }

  if (res.status === 204) return null;

  if (!res.ok) throw new Error(await readError(res));

  const text = await res.text();
  if (!text) return null;
  return JSON.parse(text);
}
