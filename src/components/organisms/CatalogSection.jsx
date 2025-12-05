import React from "react";
import ProductCard from "../molecules/ProductCard";

const CatalogSection = ({ id, title, products }) => {
  return (
    <section id={id} className="my-5">
      <h3 className="fw-bold mb-4">{title}</h3>

      <div className="row g-4">
        {products.map((p) => (
          <div key={p.id} className="col-md-3">
            <ProductCard
              id={p.id}
              img={p.img}
              title={p.title}
              price={p.price}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CatalogSection;
