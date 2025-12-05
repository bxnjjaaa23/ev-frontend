import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { getProduct } from "../services/api";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [producto, setProducto] = useState(null);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await getProduct(id);
        setProducto({
          ...data,
          nombre: data?.nombre || data?.title,
          precio: data?.precio ?? data?.price,
          imagen: data?.imagen || data?.img || data?.imagen_url,
          descripcion: data?.descripcion || data?.description,
        });
      } catch (error) {
        console.error("Error cargando producto:", error);
      }
    };

    loadProduct();
  }, [id]);

  if (!producto) return <h3 className="text-center mt-5">Cargando producto...</h3>;

  return (
    <div className="container mt-5">

      <button
        className="btn btn-outline-dark mb-3"
        onClick={() => (window.location.href = "/catalogo")}
      >
        ← Volver al catálogo
      </button>

      <div className="row">

        <div className="col-md-6 text-center">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="img-fluid"
            style={{
              borderRadius: "15px",
              maxHeight: "450px",
              objectFit: "contain",
            }}
          />
        </div>

        <div className="col-md-6">
          <h2 className="fw-bold">{producto.nombre}</h2>
          <h4>${producto.precio}</h4>
          <p>{producto.descripcion}</p>

          <button
            className="btn btn-dark w-100 mt-3"
            onClick={() =>
              addToCart({
                id: producto.id,
                img: producto.imagen,
                title: producto.nombre,
                price: producto.precio,
              })
            }
          >
            Agregar al carrito
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
