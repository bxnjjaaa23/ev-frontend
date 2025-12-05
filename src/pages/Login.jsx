import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../templates/MainLayout";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    const res = await login(email, password);

    if (!res.ok) {
      alert(res.error || "Credenciales incorrectas");
      return;
    }

    alert("Sesión iniciada");
    navigate("/perfil");
  };

  return (
    <MainLayout>
      <div className="container col-md-5">
        <h2 className="fw-bold text-center mb-4">Iniciar Sesión</h2>

        <form onSubmit={submit} className="card p-4 shadow">
          <label>Email</label>
          <input
            className="form-control mb-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Contraseña</label>
          <input
            className="form-control mb-3"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="btn btn-dark w-100">Ingresar</button>
        </form>
      </div>
    </MainLayout>
  );
};

export default Login;
