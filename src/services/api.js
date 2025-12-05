const stripTrailingSlash = (url) => url.replace(/\/+$/, "");

const isBrowser = typeof window !== "undefined";
const browserHost = isBrowser ? window.location.hostname : "";
const browserIsLocal =
  browserHost === "localhost" || browserHost === "127.0.0.1";

const envUrl = stripTrailingSlash(
  (process.env.REACT_APP_API_URL || "").trim()
);
const envPointsToLocal = /localhost|127\.0\.0\.1/.test(envUrl);

function resolveApiUrl() {
  if (envUrl) {
    if (!envPointsToLocal || browserIsLocal) {
      return envUrl;
    }
  }

  if (isBrowser) {
    return ""; // rutas relativas (proxy del server Express)
  }

  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }

  return "";
}

export const API_URL = resolveApiUrl();

export async function registrarUsuario(data) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function loginUsuario(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  return res.json();
}

export async function obtenerUsuario(id, token) {
  const res = await fetch(`${API_URL}/usuarios/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return res.json();
}

export async function getProducts() {
  const res = await fetch(`${API_URL}/productos`);
  return res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${API_URL}/productos/${id}`);
  return res.json();
}
