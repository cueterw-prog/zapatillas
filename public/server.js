// server.js
const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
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
