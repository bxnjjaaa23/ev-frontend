import React from "react";
import { useAuth } from "../context/AuthContext";
import MainLayout from "../templates/MainLayout";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

export default function Perfil() {
  const { user } = useAuth();

  if (!user) return <h3 className="text-center mt-5">Cargando...</h3>;

  const infoItems = [
    { label: "Nombre", value: user.nombre },
    { label: "Email", value: user.email },
    { label: "RUT", value: user.rut },
    { label: "Comuna", value: user.comuna },
    { label: "Teléfono", value: user.telefono || "No registrado" },
  ];

  return (
    <MainLayout>
      <div className="container mt-4 profile-container">
        <div className="profile-card card shadow border-0 p-4">
          <div className="d-flex align-items-center gap-3 mb-4">
            <div className="profile-avatar">
              <FaUserCircle size={64} />
            </div>
            <div>
              <p className="text-uppercase text-muted mb-1">Mi Perfil</p>
              <h2 className="fw-bold mb-0">{user.nombre}</h2>
              <span className="badge bg-dark mt-2 text-uppercase">{user.rol}</span>
            </div>
          </div>

          <div className="row g-4">
            {infoItems.map((item) => (
              <div className="col-md-6" key={item.label}>
                <div className="profile-info-item">
                  <p className="text-muted mb-0">{item.label}</p>
                  <p className="fw-semibold mb-0">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <hr className="my-4" />

          <div className="profile-payments">
            <h4 className="fw-bold">Pagos</h4>
            <p className="text-muted mb-2">
              ¿Quieres agregar o gestionar tus tarjetas guardadas?
            </p>
            <Link className="btn btn-outline-dark" to="/tarjetas">
              Ir a Mis métodos de pago
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
