import React from "react";
import { renderHook, act } from "@testing-library/react";
import { CartProvider, CartContext } from "../context/CartContext";

test("agrega un producto al carrito", () => {
  const wrapper = ({ children }) => <CartProvider>{children}</CartProvider>;

  const { result } = renderHook(() => React.useContext(CartContext), {
    wrapper,
  });

  act(() => {
    result.current.addToCart({ title: "Polera", price: 1000 });
  });

  expect(result.current.cart.length).toBe(1);
});
