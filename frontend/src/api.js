const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function api(path, method = "GET", body = null) {
  const res = await fetch(BASE + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : null,
  });
  return res.json();
}
export default api;
