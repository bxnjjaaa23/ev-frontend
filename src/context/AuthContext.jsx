import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { API_URL } from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);
  const [user, setUser] = useState(() => {
    try {
      const u = localStorage.getItem("usuario");
      if (u) return JSON.parse(u);

      const t = localStorage.getItem("token");
      if (t) {
        const payload = jwtDecode(t);
        return { id: payload.id, email: payload.email, rol: payload.rol };
      }
    } catch (err) {
      console.warn("AuthContext: fallo cargando usuario desde localStorage", err);
    }
    return null;
  });

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      localStorage.setItem("token", token);
    } else {
      delete axios.defaults.headers.common["Authorization"];
      localStorage.removeItem("token");
    }
  }, [token]);

  useEffect(() => {
    if (token && !user) {
      try {
        const payload = jwtDecode(token);
        const reconstructed = { id: payload.id, email: payload.email, rol: payload.rol };
        setUser(reconstructed);
      } catch (err) {
        console.warn("AuthContext: token inválido al reconstruir usuario:", err);
      }
    }
  }, [token, user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("usuario", JSON.stringify(user));
    } else {
      localStorage.removeItem("usuario");
    }
  }, [user]);

  const login = async (email, password) => {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, {
        email,
        password,
      });

      localStorage.setItem("usuario", JSON.stringify(res.data.usuario));
      localStorage.setItem("token", res.data.token);

      setUser(res.data.usuario);
      setToken(res.data.token);

      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.response?.data?.error };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("usuario");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
