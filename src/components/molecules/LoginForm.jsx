import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { loginUsuario } from "../../services/api";

const LoginForm = ({ onSubmit }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const auth = useAuth();
  const login = auth?.login;

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (onSubmit) onSubmit();
    if (login) {
      const res = await login(email, password);
      if (!res.ok) return alert(res.error || "Correo o contraseña incorrectos");
    } else {
      const r = await loginUsuario(email, password);
      if (!r || r.error) return alert(r?.error || "Correo o contraseña incorrectos");
    }

    alert("Inicio de sesión exitoso!");
    navigate("/perfil");
    if (onSubmit) onSubmit();
  };

  return (
    <form className="p-3" onSubmit={handleLogin} role="form">
      <div className="mb-3">
        <label className="form-label">Correo</label>
        <input
          className="form-control"
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Contraseña</label>
        <input
          className="form-control"
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button className="btn btn-dark w-100">Iniciar sesión</button>
    </form>
  );
};

export default LoginForm;
