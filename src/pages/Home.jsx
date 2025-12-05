import React from "react";
import MainLayout from "../templates/MainLayout";
import { Button } from "react-bootstrap";
import { FaWhatsapp, FaStar, FaTshirt, FaBullseye } from "react-icons/fa";

const Home = () => {
  return (
    <MainLayout>
      <section className="text-center py-5">
        <h1 className="fw-bold display-4">¡Bienvenido a Super Tienda!</h1>
        <h2 className="fw-bold">J•B•G</h2>
        <p className="mt-3 fs-5">La mejor tienda en productos de ropa.</p>

        <Button
          variant="dark"
          href="/catalogo"
          className="mt-3 px-4"
          style={{ borderRadius: "10px" }}
        >
          Ver catálogo de productos
        </Button>
      </section>

      <section className="my-5">
        <article className="mb-5">
          <h3 className="fw-bold">
            <FaStar className="me-2 text-warning" />
            ✨ Super Tienda
          </h3>
          <p>
            Es una tienda online dedicada a vender todo tipo de productos de vestuario,
            lanzada hace 3 años a pedido de nuestros fieles clientes.
          </p>
        </article>

        <article className="mb-5">
          <h3 className="fw-bold">
            <FaBullseye className="me-2 text-danger" />
            📌 Nuestra misión
          </h3>
          <p>
            Poder llegar a más lugares de Chile y que puedan conocer nuestras prendas.
          </p>
        </article>

        <article className="mb-5">
          <h3 className="fw-bold">
            <FaTshirt className="me-2 text-primary" />
            ✅ Visión
          </h3>
          <p>
            Ser la tienda online líder en productos de vestuario en Chile.
          </p>
        </article>
      </section>

      <section className="text-center my-5">
        <h2 className="fw-bold">Soporte Técnico</h2>

        <Button
          variant="success"
          size="lg"
          className="mt-3 px-4 d-flex align-items-center justify-content-center gap-2"
          href="https://wa.me/56912345678"
          target="_blank"
          style={{ borderRadius: "50px" }}
        >
          <FaWhatsapp size={26} /> Contactar por WhatsApp
        </Button>
      </section>

      <footer className="text-center py-4 text-muted">
        © 2025 Super Tienda J•B•G — Todos los derechos reservados
      </footer>
    </MainLayout>
  );
};

export default Home;
