import React from "react";
import { renderHook, act } from "@testing-library/react";
import { ThemeProvider, ThemeContext } from "../context/ThemeContext";

test("cambia entre tema claro y oscuro", () => {
  const wrapper = ({ children }) => <ThemeProvider>{children}</ThemeProvider>;

  const { result } = renderHook(() => React.useContext(ThemeContext), {
    wrapper,
  });

  const initial = result.current.theme;

  act(() => {
    result.current.toggleTheme();
  });

  expect(result.current.theme).not.toBe(initial);
});
