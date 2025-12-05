import React from "react";
import { useAuth } from "../context/AuthContext";
import MainLayout from "../templates/MainLayout";
import UserTable from "../components/admin/UserTable";
import BackButton from "../components/molecules/BackButton";

const AdminUsuarios = () => {
  const { user } = useAuth();

  if (!user || user.rol !== "admin") {
    return (
      <MainLayout>
        <h3>No autorizado</h3>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="admin-page container">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
          <BackButton fallback="/admin-panel" />
          <div>
            <p className="text-uppercase text-muted mb-1">Usuarios</p>
            <h2 className="fw-bold mb-0">Gestión de Usuarios</h2>
          </div>
        </div>

        <div className="admin-card">
          <UserTable />
        </div>
      </div>
    </MainLayout>
  );
};

export default AdminUsuarios;
