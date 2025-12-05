import React, { useContext } from "react";
import MainLayout from "../templates/MainLayout";
import { CartContext } from "../context/CartContext";
import { Button, Card, Row, Col } from "react-bootstrap";

const Carrito = () => {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <MainLayout>
      <h2 className="fw-bold mb-4">Carrito de compras</h2>

      {cart.length === 0 ? (
        <p>No hay productos en el carrito 🛒</p>
      ) : (
        <>
          <Row className="g-3">
            {cart.map((item, index) => (
              <Col key={index} xs={12} md={6} lg={4}>
                <Card className="shadow">
                  <Card.Img src={item.img} />
                  <Card.Body>
                    <Card.Title>{item.title}</Card.Title>
                    <Card.Text>${item.price}</Card.Text>

                    <Button
                      variant="danger"
                      onClick={() => removeFromCart(index)}
                    >
                      Quitar
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          <hr />

          <h4>Total: ${total}</h4>
          <Button variant="secondary" onClick={clearCart}>
            Vaciar carrito
          </Button>
        </>
      )}
    </MainLayout>
  );
};

export default Carrito;
