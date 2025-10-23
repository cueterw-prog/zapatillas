// db.js
const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",         // tu usuario de MySQL
  password: "",          // tu contraseña (si no tienes, deja vacío)
  database: "tienda"     // el nombre de tu base de datos
});

connection.connect((err) => {
  if (err) {
    console.error("❌ Error al conectar a MySQL:", err);
  } else {
    console.log("✅ Conectado a la base de datos MySQL");
  }
});

module.exports = connection;
