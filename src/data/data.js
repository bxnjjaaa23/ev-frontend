const data = {
  products: [
    {
      id: 1,
      title: "Polera Hombre",
      price: 19990,
      img: require("../assets/img/poleraH.png"),
      category: "poleras",
      description: "Polera clásica para hombre, suave, cómoda y de alta calidad."
    },
    {
      id: 2,
      title: "Polera Mujer",
      price: 18990,
      img: require("../assets/img/poleraM.png"),
      category: "poleras",
      description: "Polera elegante para mujer con diseño moderno y versátil."
    },
    {
      id: 3,
      title: "Polerón Unisex",
      price: 25990,
      img: require("../assets/img/polerones.jpg"),
      category: "polerones",
      description: "Polerón unisex con interior térmico para mayor comodidad.",
      discount: 15 // porcentaje de oferta
    },
    {
      id: 4,
      title: "Buzo Unisex",
      price: 24990,
      img: require("../assets/img/buzos.jpg"),
      category: "polerones",
      description: "Buzo deportivo ideal para entrenamiento y uso diario."
    },
    {
      id: 5,
      title: "Zapatillas Hombre",
      price: 32990,
      img: require("../assets/img/zapatillas.jpeg"),
      category: "zapatillas",
      description: "Zapatillas de alta resistencia para uso urbano."
    },
    {
      id: 6,
      title: "Zapatillas Mujer",
      price: 31990,
      img: require("../assets/img/zapatillasM.jpg"),
      category: "zapatillas",
      description: "Zapatillas ligeras para mujer con estilo y comodidad.",
      discount: 10
    },
    {
      id: 7,
      title: "Mochila Deportiva",
      price: 15990,
      img: require("../assets/img/mochila.jpg"),
      category: "accesorios",
      description: "Mochila espaciosa para uso escolar, deportivo o urbano."
    },
    {
      id: 8,
      title: "Gorro Invierno",
      price: 9990,
      img: require("../assets/img/gorro.jpeg"),
      category: "accesorios",
      description: "Gorro abrigado ideal para días fríos.",
      discount: 20
    }
  ],

  categories: [
    { id: "poleras", name: "Poleras" },
    { id: "polerones", name: "Polerones" },
    { id: "zapatillas", name: "Zapatillas" },
    { id: "accesorios", name: "Accesorios" }
  ],

  blog: [
    {
      id: 1,
      title: "Cómo elegir la mejor polera para verano",
      content:
        "Elige una polera ligera, transpirable y hecha de algodón para obtener la mejor comodidad durante los días calurosos."
    },
    {
      id: 2,
      title: "Top 5 zapatillas del 2025",
      content:
        "Estas son las mejores zapatillas del año según nuestros usuarios. Comodidad y estilo asegurados."
    },
    {
      id: 3,
      title: "Consejos para cuidar tu ropa",
      content:
        "Lavar con agua fría, evitar secadora y usar detergentes suaves son claves para mantener tu ropa como nueva."
    }
  ]
};

export default data;
