// Single source for the backend base URL.
// Trailing slashes stripped so `${API_URL}/path` never becomes `//path`.
export const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

// fetch + JSON with a clear error for non-2xx and network failures.
// emptyOn404: treat "not found" as "no content yet" and resolve to null.
export async function fetchJson(path, { emptyOn404 = false } = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`);
  } catch {
    throw new Error("Cannot reach the server. Please check your connection.");
  }
  if (emptyOn404 && res.status === 404) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.message || data?.error || `Request failed (${res.status})`);
  }
  return data;
}
