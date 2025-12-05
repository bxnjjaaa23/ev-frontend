import React, { useState } from "react";
import MainLayout from "../templates/MainLayout";
import axios from "axios";
import { API_URL } from "../services/api";

export default function Registro() {
  const [form, setForm] = useState({
    nombre: "",
    rut: "",
    email: "",
    comuna: "",
    fechaNacimiento: "",
    telefono: "",
    password: "",
    repetirPassword: "",
  });

  const comunas = [
    "Santiago", "Cerrillos", "Cerro Navia", "Conchalí", "El Bosque", "Estación Central",
    "Huechuraba", "Independencia", "La Cisterna", "La Florida", "La Pintana", "La Reina",
    "Las Condes", "Lo Barnechea", "Lo Espejo", "Lo Prado", "Macul", "Maipú", "Ñuñoa",
    "Pedro Aguirre Cerda", "Peñalolén", "Providencia", "Pudahuel", "Quilicura", "Quinta Normal",
    "Recoleta", "Renca", "San Joaquín", "San Miguel", "San Ramón", "Vitacura"
  ];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.repetirPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    if (!form.fechaNacimiento) {
      alert("Debe ingresar su fecha de nacimiento");
      return;
    }

    try {
      let rol = "cliente";
      if (form.email.endsWith("@admin.cl")) rol = "admin";
      else if (form.email.endsWith("@ventas.cl")) rol = "vendedor";

      const res = await axios.post(`${API_URL}/auth/register`, {
        nombre: form.nombre,
        rut: form.rut,
        email: form.email,
        comuna: form.comuna,
        fechaNacimiento: form.fechaNacimiento,
        telefono: form.telefono,
        password: form.password,
        rol,
      });

      alert("Usuario registrado con éxito");
      console.log("REGISTRO:", res.data);

      window.location.href = "/login";

    } catch (err) {
      console.error("ERROR REGISTRO:", err);
      const message = err.response?.data?.error || err.message || "Error conectando al servidor";
      alert(message);
    }
  };

  return (
    <MainLayout>
      <div className="container mt-4" style={{ maxWidth: "600px" }}>
        <h2 className="fw-bold mb-4">Registro</h2>

        <form onSubmit={handleSubmit} className="card p-4 shadow">

          <label>Nombre*</label>
          <input
            type="text"
            name="nombre"
            className="form-control mb-3"
            value={form.nombre}
            onChange={handleChange}
            required
          />

          <label>RUT*</label>
          <input
            type="text"
            name="rut"
            className="form-control mb-3"
            value={form.rut}
            onChange={handleChange}
            required
          />

          <label>Correo electrónico*</label>
          <input
            type="email"
            name="email"
            className="form-control mb-3"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Comuna*</label>
          <select
            name="comuna"
            className="form-control mb-3"
            value={form.comuna}
            onChange={handleChange}
            required
          >
            <option value="">Seleccione una comuna</option>
            {comunas.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <label>Fecha de nacimiento*</label>
          <input
            type="date"
            name="fechaNacimiento"
            className="form-control mb-3"
            value={form.fechaNacimiento}
            onChange={handleChange}
            required
          />

          <label>Teléfono (opcional)</label>
          <input
            type="text"
            name="telefono"
            className="form-control mb-3"
            value={form.telefono}
            onChange={handleChange}
          />

          <label>Contraseña*</label>
          <input
            type="password"
            name="password"
            className="form-control mb-3"
            value={form.password}
            onChange={handleChange}
            required
          />

          <label>Repetir contraseña*</label>
          <input
            type="password"
            name="repetirPassword"
            className="form-control mb-3"
            value={form.repetirPassword}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn-dark w-100">
            Registrarse
          </button>
        </form>
      </div>
    </MainLayout>
  );
}
