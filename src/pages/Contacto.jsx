import React from "react";
import MainLayout from "../templates/MainLayout";
import { Form, Button } from "react-bootstrap";

const Contacto = () => {
  return (
    <MainLayout>
      <h2 className="text-center text-white mb-4">Contacto</h2>

      <Form className="bg-dark p-4 text-white rounded shadow">
        <Form.Group className="mb-3">
          <Form.Label>Nombre</Form.Label>
          <Form.Control placeholder="Tu nombre" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Correo</Form.Label>
          <Form.Control placeholder="correo@gmail.com" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Mensaje</Form.Label>
          <Form.Control as="textarea" rows={4} placeholder="Tu mensaje..." />
        </Form.Group>

        <Button variant="light">Enviar</Button>
      </Form>
    </MainLayout>
  );
};

export default Contacto;
