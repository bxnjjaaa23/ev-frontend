import React from "react";
import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";

const NavItem = ({ label, to }) => {
  return (
    <Nav.Link as={NavLink} to={to} className="fw-semibold">
      {label}
    </Nav.Link>
  );
};

export default NavItem;
