import React from "react";
import MainLayout from "../templates/MainLayout";
import data from "../data/data";
import ProductCard from "../components/molecules/ProductCard";

const Ofertas = () => {
  const ofertas = data.products.filter((p) => p.discount);

  return (
    <MainLayout>
      <h2 className="text-center text-white mb-4">Ofertas Especiales</h2>

      <div className="row g-4">
        {ofertas.map((p) => (
          <div className="col-md-4" key={p.id}>
            <ProductCard {...p} />
          </div>
        ))}
      </div>
    </MainLayout>
  );
};

export default Ofertas;
