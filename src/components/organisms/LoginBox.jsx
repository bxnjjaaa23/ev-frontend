import React, { useContext } from "react";
import { Card } from "react-bootstrap";
import LoginForm from "../molecules/LoginForm";
import { useAuth } from "../../context/AuthContext";

const LoginBox = () => {
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const res = await login(email, password);

    if (!res.ok) {
      alert(res.error || "Credenciales incorrectas");
      return;
    }

    alert("Inicio de sesión exitoso");
    window.location.href = "/perfil";
  };

  return (
    <Card className="shadow p-4" style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h3 className="text-center fw-bold mb-3">Iniciar sesión</h3>
      <LoginForm onSubmit={handleSubmit} />
    </Card>
  );
};

export default LoginBox;
