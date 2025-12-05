import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, token } = useAuth();

  if (!user && token) {
    try {
      const payload = jwtDecode(token);
      if (payload?.id) {
        return children;
      }
    } catch (err) {
    }
    return <div className="text-center mt-5">Cargando...</div>;
  }

  if (!user) return <Navigate to="/login" replace />;

  return children;
}
