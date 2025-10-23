const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Conexión con la base de datos MySQL de XAMPP
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'tienda_zapatillas'
});

db.connect(err => {
  if (err) {
    console.error('❌ Error al conectar con MySQL:', err);
    return;
  }
  console.log('✅ Conectado a la base de datos tienda_zapatillas');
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
