import React from "react";
import { Table, Button } from "react-bootstrap";

const ProductTable = ({ products, setProducts }) => {
  const eliminar = (index) => {
    const copia = [...products];
    copia.splice(index, 1);
    setProducts(copia);
  };

  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Imagen</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Acción</th>
        </tr>
      </thead>

      <tbody>
        {products.map((p, index) => (
          <tr key={index}>
            <td><img src={p.img} width="50" alt={p.title} /></td>
            <td>{p.title}</td>
            <td>${p.price}</td>
            <td>
              <Button variant="danger" onClick={() => eliminar(index)}>
                Eliminar
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default ProductTable;
