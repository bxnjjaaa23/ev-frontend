import React from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const AdminRoute = ({ children }) => {
  const { user, token } = useAuth();

  if (!user && token) {
    return <div className="text-center mt-5">Cargando...</div>;
  }

  if (!user) {
    const t = localStorage.getItem("token");
    if (t) {
      try {
        const payload = jwtDecode(t);
        if (payload.rol === "admin") {
          return children;
        }
      } catch (err) {
        console.warn("AdminRoute: token inválido", err);
      }
    }

    return <Navigate to="/login" />;
  }

  if (user.rol !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
};

export default AdminRoute;
