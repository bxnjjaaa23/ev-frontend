import React, { useEffect, useState } from "react";
import MainLayout from "../templates/MainLayout";
import CatalogNav from "../components/molecules/CatalogNav";
import { getProducts } from "../services/api";
import ProductCard from "../components/molecules/ProductCard";

const Catalogo = () => {
  const [productos, setProductos] = useState([]);
  const [categoria, setCategoria] = useState("todos");

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const data = await getProducts();
        const lista = Array.isArray(data) ? data : data?.productos || [];
        setProductos(lista);
      } catch (error) {
        console.error("Error cargando productos:", error);
        setProductos([]);
      }
    };

    cargarProductos();
  }, []);

  const productosFiltrados =
    categoria === "todos"
      ? productos
      : productos.filter(
          (p) => (p.categoria || p.category || "").toLowerCase() === categoria
        );

  return (
    <MainLayout>
      <h2 className="fw-bold mb-4 text-center">Catálogo</h2>

      <CatalogNav active={categoria} setActive={setCategoria} />

      <div className="row g-4 mt-4">
        {productosFiltrados.length === 0 ? (
          <p className="text-center">No hay productos en esta categoría.</p>
        ) : (
          productosFiltrados.map((p) => (
            <div key={p.id} className="col-md-3">
              <ProductCard
                id={p.id}
                img={p.imagen || p.img || p.imagen_url}
                title={p.nombre || p.title}
                price={p.precio ?? p.price}
              />
            </div>
          ))
        )}
      </div>
    </MainLayout>
  );
};

export default Catalogo;
