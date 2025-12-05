import React, { useState, useContext } from "react";
import Navbar from "../components/organisms/Navbar";
import CartSidebar from "../components/organisms/CartSidebar";
import { ThemeContext } from "../context/ThemeContext";

const MainLayout = ({ children }) => {
  const [showCart, setShowCart] = useState(false);
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`main-layout ${theme === "dark" ? "main-layout--dark" : ""}`}
      style={{
        minHeight: "100vh",
        background: theme === "dark" ? "#111" : "#f5f5f5",
        transition: "0.3s ease",
      }}
    >
      <Navbar openCart={() => setShowCart(true)} />

      <CartSidebar show={showCart} handleClose={() => setShowCart(false)} />

      <main
        className="main-layout__content container py-5"
        style={{ color: theme === "dark" ? "white" : "#222" }}
      >
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
