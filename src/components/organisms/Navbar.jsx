import React, { useContext } from "react";
import { Navbar as BsNavbar, Container, Nav } from "react-bootstrap";
import NavItem from "../molecules/NavItem";
import logo from "../../assets/img/loggo.png";

import { FaShoppingCart } from "react-icons/fa";
import { FaSun, FaMoon } from "react-icons/fa6";

import { ThemeContext } from "../../context/ThemeContext";
import { CartContext } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext"; // ← FIX

const Navbar = ({ openCart }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { cart } = useContext(CartContext);
  const auth = useAuth() || {};
  const { user, logout } = auth;

  return (
    <BsNavbar
      bg="light"
      expand="lg"
      style={{
        boxShadow: "0 2px 10px rgba(0,0,0,0.25)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <Container>
        <BsNavbar.Brand href="/" className="d-flex align-items-center">
          <img
            src={logo}
            alt="Logo"
            style={{ width: "50px", height: "50px", objectFit: "contain" }}
          />
        </BsNavbar.Brand>

        <BsNavbar.Toggle aria-controls="navbar-nav" />

        <BsNavbar.Collapse id="navbar-nav">
          <Nav className="ms-auto align-items-center">

            <NavItem label="Inicio" to="/" />
            <NavItem label="Catálogo" to="/catalogo" />

            {!user && (
              <>
                <NavItem label="Login" to="/login" />
                <NavItem label="Registro" to="/registro" />
              </>
            )}

            {user && (
              <>
                <NavItem label="Perfil" to="/perfil" />
                <NavItem label="Mis Tarjetas" to="/tarjetas" />
              </>
            )}

            {user?.rol === "admin" && <NavItem label="Admin Panel" to="/admin-panel" />}
            {user?.rol === "vendedor" && (
              <NavItem label="Panel Vendedor" to="/vendedor-panel" />
            )}

            <div
              style={{
                cursor: "pointer",
                position: "relative",
                marginLeft: "15px",
              }}
              onClick={openCart}
            >
              <FaShoppingCart size={22} />

              {cart.length > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-5px",
                    right: "-8px",
                    background: "red",
                    color: "white",
                    borderRadius: "50%",
                    width: "18px",
                    height: "18px",
                    fontSize: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                  }}
                >
                  {cart.length}
                </span>
              )}
            </div>

            {user && (
              <span className="ms-3 text-muted">Hola, {user.nombre || user.email}</span>
            )}

            {user && (
              <button
                className="btn btn-danger ms-3"
                onClick={logout}
              >
                Cerrar sesión
              </button>
            )}

            <button
              className="btn btn-outline-dark ms-3 d-flex align-items-center gap-2"
              onClick={toggleTheme}
              style={{ borderRadius: "30px" }}
            >
              {theme === "dark" ? <FaSun /> : <FaMoon />}
            </button>

          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;
