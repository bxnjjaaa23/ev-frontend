import React, { useEffect, useState } from "react";
import MainLayout from "../templates/MainLayout";
import BackButton from "../components/molecules/BackButton";
import { getProducts, createProduct, updateProduct, deleteProduct } from "../services/apiProductos";
import { authHeaders } from "../services/apiClient";

const categoriasDisponibles = [
  { value: "poleras", label: "Poleras" },
  { value: "polerones", label: "Polerones" },
  { value: "zapatillas", label: "Zapatillas" },
  { value: "accesorios", label: "Accesorios" },
];

const AdminProductos = () => {
  const [productos, setProductos] = useState([]);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [productoEdit, setProductoEdit] = useState({
    id: "",
    nombre: "",
    precio: "",
    imagen: "",
    categoria: "",
    descripcion: "",
  });
  const [error, setError] = useState("");

  const cargarProductos = async () => {
    try {
      const data = await getProducts();
      setProductos(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError(err.message || "No se pudieron cargar los productos");
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const handleChange = (e) => {
    setProductoEdit({ ...productoEdit, [e.target.name]: e.target.value });
  };

  const resetForm = () =>
    setProductoEdit({
      id: "",
      nombre: "",
      precio: "",
      imagen: "",
      categoria: "",
      descripcion: "",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!productoEdit.nombre || !productoEdit.precio) {
      setError("Nombre y precio son obligatorios");
      return;
    }

    const payload = {
      nombre: productoEdit.nombre,
      precio: Number(productoEdit.precio),
      imagen: productoEdit.imagen,
      categoria: productoEdit.categoria,
      descripcion: productoEdit.descripcion,
    };

    try {
      if (modoEdicion) {
        await updateProduct(productoEdit.id, payload, authHeaders());
        alert("Producto actualizado");
      } else {
        await createProduct(payload, authHeaders());
        alert("Producto creado correctamente");
      }
      await cargarProductos();
      setModoEdicion(false);
      resetForm();
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  const activarEdicion = (p) => {
    setModoEdicion(true);
    setProductoEdit({
      id: p.id,
      nombre: p.nombre || p.title || "",
      precio: p.precio ?? p.price ?? "",
      imagen: p.imagen || p.img || "",
      categoria: p.categoria || p.category || "",
      descripcion: p.descripcion || p.description || "",
    });
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Deseas eliminar este producto?")) return;
    try {
      await deleteProduct(id, authHeaders());
      alert("Producto eliminado");
      cargarProductos();
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  return (
    <MainLayout>
      <div className="admin-page container">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
          <BackButton fallback="/admin-panel" />
          <div>
            <p className="text-uppercase text-muted mb-1">Inventario</p>
            <h2 className="fw-bold mb-0">Administrar Productos</h2>
          </div>
        </div>

        <div className="row g-4 mt-1">
          <div className="col-lg-5">
            <div className="admin-card">
              <h4 className="fw-bold mb-3">
                {modoEdicion ? "Editar Producto" : "Nuevo Producto"}
              </h4>

              {error && <p className="text-danger">{error}</p>}

              <form onSubmit={handleSubmit} className="admin-form">
                <input
                  className="form-control"
                  type="text"
                  name="nombre"
                  placeholder="Nombre del producto"
                  value={productoEdit.nombre}
                  onChange={handleChange}
                  required
                />

                <input
                  className="form-control"
                  type="number"
                  name="precio"
                  placeholder="Precio"
                  value={productoEdit.precio}
                  onChange={handleChange}
                  required
                />

                <input
                  className="form-control"
                  type="text"
                  name="imagen"
                  placeholder="URL de la imagen"
                  value={productoEdit.imagen}
                  onChange={handleChange}
                />

                <select
                  className="form-control"
                  name="categoria"
                  value={productoEdit.categoria}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecciona una categoría</option>
                  {categoriasDisponibles.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>

                <textarea
                  className="form-control"
                  name="descripcion"
                  placeholder="Descripción"
                  rows={3}
                  value={productoEdit.descripcion}
                  onChange={handleChange}
                />

                <div className="d-flex gap-2 flex-wrap">
                  <button className="btn btn-dark flex-grow-1">
                    {modoEdicion ? "Guardar Cambios" : "Crear Producto"}
                  </button>

                  {modoEdicion && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => {
                        setModoEdicion(false);
                        resetForm();
                      }}
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="admin-card">
              <h4 className="fw-bold mb-3">Inventario actual</h4>
              <div className="table-responsive admin-table">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Precio</th>
                      <th>Imagen</th>
                      <th>Categoría</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {productos.map((p) => (
                      <tr key={p.id}>
                        <td className="text-muted">#{p.id}</td>
                        <td className="fw-semibold">{p.nombre || p.title}</td>
                        <td>${p.precio ?? p.price}</td>
                        <td>
                          <div className="admin-table__image">
                            <img
                              src={p.imagen || p.img}
                              alt={p.nombre || p.title}
                            />
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-light text-dark text-uppercase">
                            {p.categoria || p.category || "-"}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <button
                              className="btn btn-sm btn-outline-warning"
                              onClick={() => activarEdicion(p)}
                            >
                              Editar
                            </button>

                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleEliminar(p.id)}
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AdminProductos;
