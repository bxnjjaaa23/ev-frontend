import React from "react";
import { Button } from "react-bootstrap";

const AdminMenu = () => {
  return (
    <div className="d-flex flex-column gap-3 align-items-center">
      <Button variant="dark" style={{ width: "300px" }} href="/admin-productos">
        Administrar Productos
      </Button>
      <Button variant="dark" style={{ width: "300px" }} href="/admin-usuarios">
        Administrar Usuarios
      </Button>
      <Button variant="dark" style={{ width: "300px" }} href="/admin-ordenes">
        Administrar Órdenes
      </Button>
    </div>
  );
};

export default AdminMenu;
