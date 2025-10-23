async function cargarProductos() {
  const res = await fetch("http://localhost:3000/api/productos");
  const productos = await res.json();

  const contenedor = document.getElementById("lista-productos");
  contenedor.innerHTML = "";

  productos.forEach(p => {
    const item = document.createElement("div");
    item.classList.add("producto");
    item.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <p>💲${p.precio}</p>
      <button>Agregar al carrito</button>
    `;
    contenedor.appendChild(item);
  });
}

cargarProductos();
