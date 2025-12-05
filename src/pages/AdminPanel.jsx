import React from "react";
import MainLayout from "../templates/MainLayout";
import { Link } from "react-router-dom";
import OrderTable from "../components/admin/OrderTable";
import { useAuth } from "../context/AuthContext"; // <-- FIX DEFINITIVO
import BackButton from "../components/molecules/BackButton";

const AdminPanel = () => {
  const { user } = useAuth();

  if (!user || user.rol !== "admin") {
    return (
      <MainLayout>
        <h3 className="text-center mt-5">No autorizado</h3>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="admin-panel container">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
          <BackButton fallback="/" />
          <div>
            <p className="text-uppercase text-muted mb-1">Centro de control</p>
            <h2 className="fw-bold mb-0">Panel Administrativo</h2>
          </div>
        </div>

        <div className="admin-quick-actions d-flex flex-wrap gap-3 mb-5">
          <Link className="admin-pill" to="/admin-productos">
            Gestionar Productos
          </Link>

          <Link className="admin-pill" to="/admin-usuarios">
            Gestionar Usuarios
          </Link>

          <Link className="admin-pill" to="/admin-dashboard">
            Dashboard
          </Link>
        </div>

        <section className="admin-card">
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-3">
            <h4 className="fw-bold mb-0">Órdenes Recientes</h4>
            <span className="text-muted">Historial en tiempo real</span>
          </div>
          <OrderTable />
        </section>
      </div>
    </MainLayout>
  );
};

export default AdminPanel;
