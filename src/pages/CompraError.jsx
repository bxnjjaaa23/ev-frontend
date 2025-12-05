import React from "react";
import MainLayout from "../templates/MainLayout";

const CompraError = () => (
  <MainLayout>
    <h2 className="text-center text-danger">✘ Error en la compra</h2>
    <p className="text-center text-white mt-3">
      Ocurrió un problema al procesar tu pago.
    </p>
  </MainLayout>
);

export default CompraError;
