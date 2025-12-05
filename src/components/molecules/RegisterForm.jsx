import React, { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { API_URL } from "../../services/api";

const validarRUT = (rut) => {
  const regex = /^[0-9]{7,8}-[0-9kK]{1}$/;
  return regex.test(rut);
};

const comunasSantiago = [
  "Santiago Centro",
  "Providencia",
  "Las Condes",
  "La Florida",
  "Maipú",
  "Puente Alto",
  "Ñuñoa",
  "Macul",
  "Vitacura",
  "San Miguel",
  "San Bernardo",
  "La Pintana"
];

const RegisterForm = () => {
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    email: "",
    comuna: "",
    rut: "",
    password: "",
    repassword: "",
  });

  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setExito("");

    if (!form.nombre || !form.email || !form.comuna || !form.rut || !form.password || !form.repassword) {
      return setError("Completa todos los campos obligatorios.");
    }

    if (!validarRUT(form.rut)) {
      return setError("RUT inválido. Formato: 12345678-9");
    }

    if (form.password.length < 6) {
      return setError("La contraseña debe tener mínimo 6 caracteres.");
    }

    if (form.password !== form.repassword) {
      return setError("Las contraseñas no coinciden.");
    }

    const rol = form.email.endsWith("@admin.cl")
      ? "admin"
      : form.email.endsWith("@ventas.cl")
      ? "vendedor"
      : "cliente";

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: form.nombre,
          rut: form.rut,
          email: form.email,
          comuna: form.comuna,
          telefono: form.telefono,
          password: form.password,
          rol
        }),
      });

      const data = await res.json();

      if (data.error) {
        return setError(data.error);
      }

      setExito("Registro exitoso 🎉 Redirigiendo...");
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);

    } catch (err) {
      setError("Error conectando al servidor.");
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="p-3">

      {error && <Alert variant="danger">{error}</Alert>}
      {exito && <Alert variant="success">{exito}</Alert>}

      <Form.Group className="mb-3">
        <Form.Label>Nombre *</Form.Label>
        <Form.Control type="text" name="nombre" onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>RUT *</Form.Label>
        <Form.Control type="text" name="rut" placeholder="12345678-9" onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Correo electrónico *</Form.Label>
        <Form.Control type="email" name="email" placeholder="correo@gmail.com" onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Comuna *</Form.Label>
        <Form.Select name="comuna" onChange={handleChange}>
          <option value="">Selecciona tu comuna</option>
          {comunasSantiago.map((c) => (
            <option value={c} key={c}>
              {c}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Teléfono (opcional)</Form.Label>
        <Form.Control type="text" name="telefono" onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Contraseña *</Form.Label>
        <Form.Control type="password" name="password" onChange={handleChange} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Repetir contraseña *</Form.Label>
        <Form.Control type="password" name="repassword" onChange={handleChange} />
      </Form.Group>

      <Button variant="dark" type="submit" className="w-100">
        Registrarse
      </Button>
    </Form>
  );
};

export default RegisterForm;
