import React, { useContext, useState } from "react";
import { Offcanvas, Button } from "react-bootstrap";
import { CartContext } from "../../context/CartContext";
import { crearOrden } from "../../services/apiOrdenes";
import { useAuth } from "../../context/AuthContext";
import PaymentModal from "./PaymentModal";

const CartSidebar = ({ show, handleClose }) => {
  const { cart, addToCart, decreaseQty, removeFromCart, clearCart } =
    useContext(CartContext);

  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  const { user, token } = useAuth();
  const [showPayment, setShowPayment] = useState(false);

  const abrirPago = () => {
    if (!user) return alert("Debes iniciar sesión para comprar");
    if (cart.length === 0) return alert("Tu carrito está vacío");
    setShowPayment(true);
  };

  const procesarPago = async (paymentData) => {
    const orden = {
      usuario_id: user.id,
      total,
      productos: cart, // el backend espera la llave `productos`
    };

    const res = await crearOrden(orden, token);
    if (res.error) {
      throw new Error(res.error);
    }

    console.log("Pago confirmado:", paymentData);
    clearCart();
    setShowPayment(false);
    handleClose();
    alert("✔ Pago realizado con éxito. Orden registrada.");
  };

  return (
    <Offcanvas show={show} onHide={handleClose} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Carrito</Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body>
        {cart.length === 0 ? (
          <p>Tu carrito está vacío 🛒</p>
        ) : (
          cart.map((item) => (
            <div key={item.title} className="d-flex mb-3">
              <img
                src={item.img}
                alt="producto"
                style={{
                  width: "70px",
                  height: "70px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />

              <div className="ms-3 flex-grow-1">
                <h6>{item.title}</h6>
                <p>${item.price}</p>

                <div className="d-flex align-items-center">
                  <Button size="sm" variant="secondary" onClick={() => decreaseQty(item.title)}>
                    -
                  </Button>

                  <span className="mx-2">{item.qty}</span>

                  <Button size="sm" variant="secondary" onClick={() => addToCart(item)}>
                    +
                  </Button>
                </div>
              </div>

              <Button variant="danger" size="sm" onClick={() => removeFromCart(item.title)}>
                X
              </Button>
            </div>
          ))
        )}

        {cart.length > 0 && (
          <>
            <hr />
            <h5>Total: ${total}</h5>

            <Button variant="success" className="w-100 mt-3" onClick={abrirPago}>
              Comprar
            </Button>

            <Button variant="secondary" className="w-100 mt-3" onClick={clearCart}>
              Vaciar carrito
            </Button>
          </>
        )}
      </Offcanvas.Body>
      <PaymentModal
        show={showPayment}
        onClose={() => setShowPayment(false)}
        onConfirm={procesarPago}
        total={total}
        user={user}
      />
    </Offcanvas>
  );
};

export default CartSidebar;
