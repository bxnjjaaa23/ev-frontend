import React from "react";
import MainLayout from "../templates/MainLayout";

const Nosotros = () => {
  return (
    <MainLayout>
      <h2 className="text-center text-white mb-4">Nosotros</h2>

      <div className="text-white bg-dark p-4 rounded shadow">
        <h4>✨ Super Tienda</h4>
        <p>
          Somos una tienda online con más de 3 años ofreciendo productos de
          vestuario de alta calidad a precios accesibles.
        </p>

        <h4>📌 Nuestra misión</h4>
        <p>
          Llegar a todos los rincones de Chile con productos de calidad premium.
        </p>

        <h4>✅ Visión</h4>
        <p>
          Ser la tienda online líder del país, reconocida por su atención al
          cliente y precios accesibles.
        </p>
      </div>
    </MainLayout>
  );
};

export default Nosotros;
