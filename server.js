// server.js
const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.static('public'));
app.use(bodyParser.json());

// 🔹 Conexión a MySQL (XAMPP)
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // Deja vacío si no tienes contraseña
  database: 'tienda_zapatillas'
});

db.connect(err => {
  if (err) throw err;
  console.log('✅ Conectado a MySQL desde XAMPP');
});

// 🔹 Registro de usuario
app.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  db.query('INSERT INTO usuarios (username, password) VALUES (?, ?)', [username, hashedPassword],
    err => {
      if (err) return res.status(500).json({ message: 'Error al registrar usuario' });
      res.json({ message: 'Usuario registrado correctamente' });
    });
});

// 🔹 Login de usuario
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  db.query('SELECT * FROM usuarios WHERE username = ?', [username], async (err, results) => {
    if (err) return res.status(500).json({ message: 'Error al consultar la base de datos' });
    if (results.length === 0) return res.status(401).json({ message: 'Usuario no encontrado' });

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
      res.json({ message: 'Inicio de sesión exitoso' });
    } else {
      res.status(401).json({ message: 'Contraseña incorrecta' });
    }
  });
});

// 🔹 Iniciar servidor
app.listen(3000, () => console.log('🚀 Servidor corriendo en http://localhost:3000'));

// ====================================================
// 🧾 PRODUCTOS
// ====================================================

// Obtener todos los productos
app.get('/productos', (req, res) => {
  db.query('SELECT * FROM productos', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Agregar un producto
app.post('/productos', (req, res) => {
  const { nombre, precio, categoria, imagen } = req.body;
  const sql = 'INSERT INTO productos (nombre, precio, categoria, imagen) VALUES (?, ?, ?, ?)';
  db.query(sql, [nombre, precio, categoria, imagen], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Producto agregado correctamente' });
  });
});


// ====================================================
// 💰 VENTAS
// ====================================================

// Registrar una venta
app.post('/ventas', (req, res) => {
  const { usuario_id, producto_id, cantidad, metodo_pago, total } = req.body;
  const sql = `INSERT INTO ventas (usuario_id, producto_id, cantidad, metodo_pago, total)
               VALUES (?, ?, ?, ?, ?)`;
  db.query(sql, [usuario_id, producto_id, cantidad, metodo_pago, total], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Venta registrada con éxito' });
  });
});

// Obtener todas las ventas
app.get('/ventas', (req, res) => {
  const sql = `
    SELECT v.id, u.username, p.nombre AS producto, v.cantidad, v.metodo_pago, v.total, v.fecha
    FROM ventas v
    JOIN usuarios u ON v.usuario_id = u.id
    JOIN productos p ON v.producto_id = p.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});


// ====================================================
// 🚀 INICIO DEL SERVIDOR
// ====================================================
app.listen(3000, () => {
  console.log('🚀 Servidor corriendo en http://localhost:3000');
});
