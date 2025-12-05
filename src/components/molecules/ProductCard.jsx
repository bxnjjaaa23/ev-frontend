import React, { useContext } from "react";
import { Card, Button } from "react-bootstrap";
import { CartContext } from "../../context/CartContext";

const ProductCard = ({ id, img, title, price }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <Card
      className="shadow-sm"
      style={{
        borderRadius: "15px",
        padding: "10px",
        border: "1px solid #ddd",
        background: "white",
      }}
    >
      <Card.Img
        variant="top"
        src={img}
        alt={title}
        style={{
          borderRadius: "10px",
          objectFit: "cover",
          width: "100%",
          height: "220px",
        }}
      />

      <Card.Body className="text-center">
        <Card.Title style={{ fontWeight: "700", color: "#111" }}>
          {title}
        </Card.Title>

        <p
          style={{
            color: "#000",
            fontWeight: "600",
            margin: 0,
            fontSize: "1.1rem",
          }}
        >
          ${price}
        </p>

        <Button
          variant="dark"
          className="mt-3 w-100"
          onClick={() => addToCart({ id, img, title, price })}
        >
          Agregar al carrito
        </Button>

        <Button
          variant="outline-dark"
          className="mt-2 w-100"
          href={`/producto/${id}`}
        >
          Ver producto
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
