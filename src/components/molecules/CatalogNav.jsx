import React, { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

const categories = [
  { label: "Poleras", value: "poleras" },
  { label: "Polerones", value: "polerones" },
  { label: "Zapatillas", value: "zapatillas" },
  { label: "Accesorios", value: "accesorios" },
  { label: "Todos", value: "todos" },
];

const CatalogNav = ({ active, setActive }) => {
  const { theme } = useContext(ThemeContext);

  const isDark = theme === "dark";

  return (
    <div className="catalog-nav d-flex justify-content-center gap-3 mb-4 flex-wrap">
      {categories.map((cat) => {
        const isSelected = active === cat.value;

        return (
          <button
            key={cat.value}
            onClick={() => setActive(cat.value)}
            className="btn"
            style={{
              borderRadius: "10px",
              padding: "8px 18px",
              fontWeight: "600",
              border: "1px solid",
              transition: "0.2s ease",

              background: isSelected
                ? isDark
                  ? "#fff"
                  : "#000"
                : "transparent",

              color: isSelected
                ? isDark
                  ? "#000"
                  : "#fff"
                : isDark
                ? "#ddd"
                : "#333",

              borderColor: isSelected
                ? isDark
                  ? "#fff"
                  : "#000"
                : isDark
                ? "#555"
                : "#aaa",
            }}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
};

export default CatalogNav;
