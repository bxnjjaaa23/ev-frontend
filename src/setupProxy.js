const { createProxyMiddleware } = require("http-proxy-middleware");

const routes = ["/auth", "/productos", "/ordenes", "/reclamos", "/usuarios"];

module.exports = function setupProxy(app) {
  const target =
    process.env.REACT_APP_API_URL?.replace(/\/$/, "") || "http://localhost:3000";

  routes.forEach((route) => {
    app.use(
      route,
      createProxyMiddleware({
        target,
        changeOrigin: true,
      })
    );
  });
};
