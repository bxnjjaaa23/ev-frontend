import { render, screen } from "@testing-library/react";
import AdminPanel from "../pages/AdminPanel";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { ThemeProvider } from "../context/ThemeContext";
import { CartProvider } from "../context/CartContext";

beforeAll(() => {
  window.matchMedia = window.matchMedia || function () {
    return {
      matches: false,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    };
  };
});

test("AdminPanel muestra contenido cuando hay un usuario admin", () => {
  const admin = { id: 1, email: "admin@admin.cl", nombre: "Admin", rol: "admin" };
  localStorage.setItem("usuario", JSON.stringify(admin));

  render(
    <MemoryRouter>
      <ThemeProvider>
        <AuthProvider>
          <CartProvider>
            <AdminPanel />
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>
  );

  expect(screen.getByText(/Panel Administrativo/i)).toBeInTheDocument();

  localStorage.removeItem("usuario");
});
