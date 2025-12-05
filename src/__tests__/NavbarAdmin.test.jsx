import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "../components/organisms/Navbar";
import { AuthProvider } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { ThemeContext } from "../context/ThemeContext";

test("muestra Admin Panel cuando el usuario es admin", () => {
  const admin = { id: 1, email: "admin@admin.cl", nombre: "Admin", rol: "admin" };
  localStorage.setItem("usuario", JSON.stringify(admin));

  render(
    <MemoryRouter>
      <ThemeContext.Provider value={{ theme: "light", toggleTheme: jest.fn() }}>
        <AuthProvider>
          <CartContext.Provider value={{ cart: [] }}>
            <Navbar openCart={() => {}} />
          </CartContext.Provider>
        </AuthProvider>
      </ThemeContext.Provider>
    </MemoryRouter>
  );

  expect(screen.getByText(/Admin Panel/i)).toBeInTheDocument();

  localStorage.removeItem("usuario");
});
