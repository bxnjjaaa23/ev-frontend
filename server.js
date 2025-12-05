const express = require("express");
const path = require("path");
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

const buildPath = path.join(__dirname, "build");

// Proxy API requests to the backend so clients only need to connect to the
// same origin (frontend server) and the static server will forward calls to
// the actual backend listening on port 3000. This avoids exposing port 3000 to
// the public and prevents client 'Network Error' because of `localhost`.
app.use('/auth', createProxyMiddleware({ target: 'http://localhost:3000', changeOrigin: true }));
app.use('/productos', createProxyMiddleware({ target: 'http://localhost:3000', changeOrigin: true }));
app.use('/ordenes', createProxyMiddleware({ target: 'http://localhost:3000', changeOrigin: true }));
app.use('/reclamos', createProxyMiddleware({ target: 'http://localhost:3000', changeOrigin: true }));
app.use('/usuarios', createProxyMiddleware({ target: 'http://localhost:3000', changeOrigin: true }));

app.use(express.static(buildPath));

app.get("/*", (req, res) => {
  res.sendFile(path.join(buildPath, "index.html"));
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Frontend corriendo en http://0.0.0.0:${PORT}`);
});
