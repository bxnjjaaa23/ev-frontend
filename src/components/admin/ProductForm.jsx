import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";

const ProductForm = ({ products, setProducts }) => {
  const [form, setForm] = useState({
    title: "",
    price: "",
    img: "",
    categoria: "poleras", // categoría por defecto
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.price || !form.img || !form.categoria) {
      alert("Todos los campos son obligatorios");
      return;
    }

    setProducts([...products, form]);

    setForm({
      title: "",
      price: "",
      img: "",
      categoria: "poleras",
    });
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4 shadow p-4 rounded">
      <h4 className="fw-bold">Agregar Producto</h4>

      <Form.Group className="mb-3">
        <Form.Label>Nombre</Form.Label>
        <Form.Control
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Nombre del producto"
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Precio</Form.Label>
        <Form.Control
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          placeholder="Precio"
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>URL Imagen</Form.Label>
        <Form.Control
          name="img"
          value={form.img}
          onChange={handleChange}
          placeholder="https://..."
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Categoría</Form.Label>
        <Form.Select
          name="categoria"
          value={form.categoria}
          onChange={handleChange}
          required
        >
          <option value="poleras">Poleras</option>
          <option value="polerones">Polerones</option>
          <option value="zapatillas">Zapatillas</option>
          <option value="accesorios">Accesorios</option>
        </Form.Select>
      </Form.Group>

      <Button variant="dark" type="submit" className="w-100">
        Agregar Producto
      </Button>
    </Form>
  );
};

export default ProductForm;
