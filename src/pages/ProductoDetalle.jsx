import React from "react";
import { useParams } from "react-router-dom";
import MainLayout from "../templates/MainLayout";

const ProductoDetalle = () => {
  const { id } = useParams();

  return (
    <MainLayout>
      <h2 className="fw-bold">Detalle del producto #{id}</h2>
      <p>Aquí luego pondremos foto, descripción, tallas, etc.</p>
    </MainLayout>
  );
};

export default ProductoDetalle;
