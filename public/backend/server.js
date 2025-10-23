const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Conexión a la base de datos
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // pon tu contraseña de MySQL si tienes una
  database: 'tienda_zapatillas'
});

db.connect(err => {
  if (err) throw err;
  console.log('✅ Conectado a MySQL');
});

// 🔹 Obtener todos los productos
app.get('/api/productos', (req, res) => {
  db.query('SELECT * FROM productos', (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// 🔹 Agregar producto
app.post('/api/productos', (req, res) => {
  const { nombre, precio, categoria, imagen } = req.body;
  const sql = 'INSERT INTO productos (nombre, precio, categoria, imagen) VALUES (?, ?, ?, ?)';
  db.query(sql, [nombre, precio, categoria, imagen], (err, result) => {
    if (err) throw err;
    res.json({ message: 'Producto agregado correctamente' });
  });
});

app.listen(3000, () => console.log('🚀 Servidor corriendo en http://localhost:3000'));
