import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import LoginForm from "../components/molecules/LoginForm";

test("renderiza campos de login", () => {
  render(
    <MemoryRouter>
      <LoginForm onSubmit={() => {}} />
    </MemoryRouter>
  );

  expect(screen.getByPlaceholderText("Correo electrónico")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("Contraseña")).toBeInTheDocument();
});

test("envía el formulario correctamente", () => {
  const mockSubmit = jest.fn();
  render(
    <MemoryRouter>
      <LoginForm onSubmit={mockSubmit} />
    </MemoryRouter>
  );

  fireEvent.submit(screen.getByRole("form"));
  expect(mockSubmit).toHaveBeenCalled();
});
