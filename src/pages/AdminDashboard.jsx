import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import MainLayout from "../templates/MainLayout";
import { Card, Row, Col, Table } from "react-bootstrap";
import BackButton from "../components/molecules/BackButton";
import { API_URL } from "../services/api";

const AdminDashboard = () => {
  const { user, token } = useAuth();
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarDatos = async () => {
      if (!token) return;
      setLoading(true);
      setError("");

      try {
        const headers = {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        };

        const [usersRes, productsRes, ordersRes] = await Promise.all([
          fetch(`${API_URL}/usuarios`, { headers }),
          fetch(`${API_URL}/productos`),
          fetch(`${API_URL}/ordenes`, { headers }),
        ]);

        if (!usersRes.ok || !productsRes.ok || !ordersRes.ok) {
          throw new Error("No se pudo cargar la información del dashboard.");
        }

        const [usersData, productsData, ordersData] = await Promise.all([
          usersRes.json(),
          productsRes.json(),
          ordersRes.json(),
        ]);

        setUsers(Array.isArray(usersData) ? usersData : []);
        setProducts(Array.isArray(productsData) ? productsData : []);
        setOrders(Array.isArray(ordersData) ? ordersData : []);
      } catch (err) {
        console.error("Dashboard error:", err);
        setError(err.message || "Error cargando datos.");
      } finally {
        setLoading(false);
      }
    };

    cargarDatos();
  }, [token]);

  if (!user || user.rol !== "admin") {
    return (
      <MainLayout>
        <h3 className="text-center mt-5">No autorizado</h3>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <BackButton fallback="/admin-panel" />
      <h2 className="fw-bold text-center mb-4">Dashboard Administrativo</h2>
      {error && <p className="text-center text-danger">{error}</p>}

      <Row className="mb-5 g-4">
        <Col md={4}>
          <Card className="shadow p-3 text-center">
            <h5 className="text-muted">Total Usuarios</h5>
            <h2 className="fw-bold">{users.length}</h2>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow p-3 text-center">
            <h5 className="text-muted">Total Productos</h5>
            <h2 className="fw-bold">{products.length}</h2>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow p-3 text-center">
            <h5 className="text-muted">Total Órdenes</h5>
            <h2 className="fw-bold">{orders.length}</h2>
          </Card>
        </Col>
      </Row>

      <Card className="shadow mb-5 p-3">
        <h4 className="fw-bold mb-3">Últimos Usuarios Registrados</h4>

        {loading ? (
          <p>Cargando usuarios...</p>
        ) : users.length === 0 ? (
          <p>No hay usuarios registrados todavía.</p>
        ) : (
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Comuna</th>
                <th>Rol</th>
              </tr>
            </thead>
            <tbody>
              {users.slice(-5).map((u, i) => (
                <tr key={i}>
                  <td>{u.nombre}</td>
                  <td>{u.email}</td>
                  <td>{u.comuna}</td>
                  <td>{u.rol}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>

      <Card className="shadow mb-5 p-3">
        <h4 className="fw-bold mb-3">Últimos Productos Agregados</h4>

        {loading ? (
          <p>Cargando productos...</p>
        ) : products.length === 0 ? (
          <p>No hay productos aún.</p>
        ) : (
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Imagen</th>
              </tr>
            </thead>
            <tbody>
              {products.slice(-5).map((p, i) => (
                <tr key={i}>
                  <td>{p.title}</td>
                  <td>${p.price}</td>
                  <td>
                    <img src={p.img} alt="" width="60" />
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </MainLayout>
  );
};

export default AdminDashboard;
