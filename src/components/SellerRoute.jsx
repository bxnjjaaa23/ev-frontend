import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { jwtDecode } from "jwt-decode";

const SellerRoute = ({ children }) => {
  const { user, token } = useAuth();

  if (!user && token) {
    return <div className="text-center mt-5">Cargando...</div>;
  }

  if (!user) {
    const stored = localStorage.getItem("token");
    if (stored) {
      try {
        const payload = jwtDecode(stored);
        if (payload.rol === "vendedor") {
          return children;
        }
      } catch (err) {
        console.warn("SellerRoute: token inválido", err);
      }
    }
    return <Navigate to="/login" />;
  }

  if (user.rol !== "vendedor") {
    return <Navigate to="/" />;
  }

  return children;
};

export default SellerRoute;
