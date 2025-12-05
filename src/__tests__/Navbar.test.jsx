import { render, screen } from "@testing-library/react";
import Navbar from "../components/organisms/Navbar";
import { MemoryRouter } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { ThemeContext } from "../context/ThemeContext";

test("muestra el contador del carrito", () => {
  render(
    <MemoryRouter>
      <ThemeContext.Provider value={{ theme: "light", toggleTheme: jest.fn() }}>
        <CartContext.Provider value={{ cart: [1, 2, 3] }}>
          <Navbar openCart={() => {}} />
        </CartContext.Provider>
      </ThemeContext.Provider>
    </MemoryRouter>
  );

  expect(screen.getByText("3")).toBeInTheDocument();
});
