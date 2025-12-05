import React from "react";
import MainLayout from "../templates/MainLayout";
import { useAuth } from "../context/AuthContext";
import SavedCards from "../components/organisms/SavedCards";
import BackButton from "../components/molecules/BackButton";

const Tarjetas = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <MainLayout>
        <h3 className="text-center mt-5">Debes iniciar sesión para ver tus tarjetas.</h3>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <BackButton fallback="/perfil" />
      <div className="container mt-3">
        <h2 className="fw-bold mb-4">Mis métodos de pago</h2>
        <p className="text-muted mb-4">
          Agrega tus tarjetas para agilizar tus próximas compras. Puedes eliminarlas cuando quieras.
        </p>

        <SavedCards />
      </div>
    </MainLayout>
  );
};

export default Tarjetas;
