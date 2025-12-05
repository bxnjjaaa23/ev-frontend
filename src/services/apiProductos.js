import { API_URL } from "./api";

const withJsonHeaders = (headers = {}) => ({
  "Content-Type": "application/json",
  ...headers,
});

const parseResponse = async (res) => {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || "Error al comunicarse con la API");
  }
  return data;
};

export const getProducts = async () => {
  const res = await fetch(`${API_URL}/productos`);
  return parseResponse(res);
};

export const createProduct = async (data, headers = {}) => {
  const res = await fetch(`${API_URL}/productos`, {
    method: "POST",
    headers: withJsonHeaders(headers),
    body: JSON.stringify(data),
  });
  return parseResponse(res);
};

export const updateProduct = async (id, data, headers = {}) => {
  const res = await fetch(`${API_URL}/productos/${id}`, {
    method: "PUT",
    headers: withJsonHeaders(headers),
    body: JSON.stringify(data),
  });
  return parseResponse(res);
};

export const deleteProduct = async (id, headers = {}) => {
  const res = await fetch(`${API_URL}/productos/${id}`, {
    method: "DELETE",
    headers: withJsonHeaders(headers),
  });
  return parseResponse(res);
};
