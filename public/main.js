// Mostrar/ocultar formularios
document.getElementById('show-register').onclick = e => {
  e.preventDefault();
  document.getElementById('login-form').classList.add('hidden');
  document.getElementById('register-form').classList.remove('hidden');
};

document.getElementById('show-login').onclick = e => {
  e.preventDefault();
  document.getElementById('register-form').classList.add('hidden');
  document.getElementById('login-form').classList.remove('hidden');
};

// Registro de usuario
document.getElementById('register-form').addEventListener('submit', async e => {
  e.preventDefault();

  const username = e.target.username.value;
  const password = e.target.password.value;

  const res = await fetch('/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();
  document.getElementById('register-msg').textContent = data.message;

  if (res.ok) {
    e.target.reset();
    setTimeout(() => {
      document.getElementById('register-form').classList.add('hidden');
      document.getElementById('login-form').classList.remove('hidden');
    }, 1500);
  }
});

// Login de usuario
document.getElementById('login-form').addEventListener('submit', async e => {
  e.preventDefault();

  const username = e.target.username.value;
  const password = e.target.password.value;

  const res = await fetch('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();
  document.getElementById('login-msg').textContent = data.message;

  if (res.ok) {
    alert('✅ Bienvenido ' + username + '! Redirigiendo a la tienda...');
    window.location.href = '/tienda.html';
  }
});
