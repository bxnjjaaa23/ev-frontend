import React, { useEffect, useState } from "react";
import { obtenerTodasOrdenes } from "../../services/apiOrdenes";
import { useAuth } from "../../context/AuthContext";

const OrderTable = () => {
  const { token } = useAuth();
  const [ordenes, setOrdenes] = useState([]);
  const [expandida, setExpandida] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await obtenerTodasOrdenes(token);
        setOrdenes(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error cargando órdenes:", error);
      } finally {
        setLoading(false);
      }
    };

    cargar();
  }, [token]);

  return (
    <div className="admin-table">
      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>ID</th>
              <th>Usuario</th>
              <th>Total</th>
              <th>Fecha</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="text-center py-4">
                  Cargando...
                </td>
              </tr>
            ) : ordenes.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-4">
                  No hay órdenes registradas
                </td>
              </tr>
            ) : (
              ordenes.map((o) => (
                <React.Fragment key={o.id}>
                  <tr>
                    <td className="text-muted">#{o.id}</td>
                    <td>{o.usuario}</td>
                    <td className="fw-semibold">${o.total}</td>
                    <td>{new Date(o.fecha).toLocaleString()}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-dark"
                        onClick={() =>
                          setExpandida(expandida === o.id ? null : o.id)
                        }
                      >
                        {expandida === o.id ? "Ocultar" : "Ver detalle"}
                      </button>
                    </td>
                  </tr>

                  {expandida === o.id && (
                    <tr>
                      <td colSpan="5">
                        <div className="order-detail">
                          <strong>Productos incluidos:</strong>
                          <ul className="mt-2 mb-0">
                            {(Array.isArray(o.detalle) ? o.detalle : o.items || []).map(
                              (d, index) => (
                                <li key={index}>
                                  <span className="fw-semibold">
                                    {d.nombre || d.title || d.producto}
                                  </span>{" "}
                                  — {d.cantidad || d.qty} unid. ($
                                  {d.precio_unitario ?? d.precio ?? d.price})
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderTable;
