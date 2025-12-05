import React from "react";
import { useAuth } from "../context/AuthContext";
import MainLayout from "../templates/MainLayout";
import AdminMenu from "../components/admin/AdminMenu";

const Admin = () => {
  const { user } = useAuth();

  if (!user || user.rol !== "admin") {
    return (
      <MainLayout>
        <h3>No tienes permisos para entrar aquí.</h3>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <h2 className="fw-bold text-center mb-4">Panel Administrativo</h2>
      <AdminMenu />
    </MainLayout>
  );
};

export default Admin;
