import React, { useEffect, useState } from "react";
import MainLayout from "../templates/MainLayout";
import { useAuth } from "../context/AuthContext";
import { getProducts } from "../services/apiProductos";
import OrderTable from "../components/admin/OrderTable";

const VendedorPanel = () => {
  const { user } = useAuth();
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await getProducts();
        setProductos(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "No se pudieron cargar los productos.");
      } finally {
        setLoading(false);
      }
    };

    cargar();
  }, []);

  if (!user || user.rol !== "vendedor") {
    return (
      <MainLayout>
        <h3 className="text-center mt-5">No autorizado</h3>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="seller-panel">
        <div className="seller-panel__header text-center mb-5">
          <h2 className="fw-bold">Panel de Ventas</h2>
          <p className="text-muted">
            Revisa el catálogo disponible y las últimas órdenes realizadas.
          </p>
        </div>

        <section className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="fw-bold mb-0">Productos disponibles</h4>
            <span className="badge bg-dark rounded-pill">
              {productos.length} productos
            </span>
          </div>

          {loading ? (
            <p>Cargando productos...</p>
          ) : error ? (
            <p className="text-danger">{error}</p>
          ) : productos.length === 0 ? (
            <p>No hay productos registrados.</p>
          ) : (
            <div className="table-responsive seller-table">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th>Imagen</th>
                  </tr>
                </thead>
                <tbody>
                  {productos.map((p) => (
                    <tr key={p.id}>
                      <td className="text-muted">#{p.id}</td>
                      <td className="fw-semibold">{p.nombre || p.title}</td>
                      <td>
                        <span className="badge bg-light text-dark text-uppercase">
                          {p.categoria || p.category || "—"}
                        </span>
                      </td>
                      <td className="fw-bold">${p.precio ?? p.price}</td>
                      <td>
                        <div className="seller-table__image">
                          <img src={p.imagen || p.img} alt={p.nombre || p.title} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section>
          <h4 className="fw-bold mb-3">Órdenes recientes</h4>
          <div className="seller-card">
            <OrderTable />
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default VendedorPanel;
