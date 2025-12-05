import { render, screen, fireEvent } from "@testing-library/react";
import ProductCard from "../components/molecules/ProductCard";
import { CartContext } from "../context/CartContext";
import { ThemeContext } from "../context/ThemeContext";

test("renderiza título y precio", () => {
  render(
    <ThemeContext.Provider value={{ theme: "light" }}>
      <CartContext.Provider value={{ addToCart: jest.fn() }}>
        <ProductCard title="Polera Hombre" price={19990} img="test.jpg" />
      </CartContext.Provider>
    </ThemeContext.Provider>
  );

  expect(screen.getByText("Polera Hombre")).toBeInTheDocument();
  expect(screen.getByText("$19990")).toBeInTheDocument();
});

test("agrega al carrito al hacer clic", () => {
  const mockAdd = jest.fn();

  render(
    <ThemeContext.Provider value={{ theme: "light" }}>
      <CartContext.Provider value={{ addToCart: mockAdd }}>
        <ProductCard title="Polera Hombre" price={19990} img="test.jpg" />
      </CartContext.Provider>
    </ThemeContext.Provider>
  );

  const btn = screen.getByText("Agregar al carrito");
  fireEvent.click(btn);

  expect(mockAdd).toHaveBeenCalled();
});
