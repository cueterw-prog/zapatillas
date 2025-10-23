const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// ✅ Habilita la carpeta pública (donde están los HTML)
app.use(express.static(path.join(__dirname, "public")));

// Si tus archivos están en la carpeta "public", por ejemplo:
// public/tienda.html
// public/factura.html
// public/tienda.css
// public/factura.css

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
