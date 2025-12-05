import { API_URL } from "./api";

export async function crearOrden(data, token) {
  const res = await fetch(`${API_URL}/ordenes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function obtenerOrdenesUsuario(id, token) {
  const res = await fetch(`${API_URL}/ordenes/usuario/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
}

export async function obtenerTodasOrdenes(token) {
  const res = await fetch(`${API_URL}/ordenes`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
}
