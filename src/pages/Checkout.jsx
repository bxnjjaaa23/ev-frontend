import React, { useContext } from "react";
import MainLayout from "../templates/MainLayout";
import { CartContext } from "../context/CartContext";
import { Form, Button } from "react-bootstrap";

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);

  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  const handlePay = () => {
    clearCart();
    window.location.href = "/compra-exitosa";
  };

  return (
    <MainLayout>
      <h2 className="text-white text-center mb-4">Checkout</h2>

      <div className="bg-dark text-white p-4 rounded shadow mb-4">
        <h4>Total a pagar: ${total}</h4>
      </div>

      <Form className="bg-dark text-white p-4 rounded shadow">
        <Form.Group className="mb-3">
          <Form.Label>Nombre completo</Form.Label>
          <Form.Control placeholder="Tu nombre" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Dirección</Form.Label>
          <Form.Control placeholder="Dirección de envío" />
        </Form.Group>

        <Button variant="light" onClick={handlePay}>
          Finalizar compra
        </Button>
      </Form>
    </MainLayout>
  );
};

export default Checkout;