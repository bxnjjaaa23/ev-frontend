import React from "react";
import { Row, Col } from "react-bootstrap";
import ProductCard from "../molecules/ProductCard";

const ProductGrid = ({ products }) => {
  return (
    <Row className="g-4">
      {products.map((product, index) => (
        <Col key={index} xs={12} sm={6} md={4} lg={3}>
          <ProductCard
            img={product.img}
            title={product.title}
            price={product.price}
          />
        </Col>
      ))}
    </Row>
  );
};

export default ProductGrid;
