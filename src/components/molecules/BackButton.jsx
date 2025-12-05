import React from "react";
import { useNavigate } from "react-router-dom";

const BackButton = ({ fallback = "/" }) => {
  const navigate = useNavigate();

  const goBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate(fallback);
    }
  };

  return (
    <button className="btn btn-outline-secondary mb-3" onClick={goBack}>
      ← Volver
    </button>
  );
};

export default BackButton;
