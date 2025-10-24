let productos = [];
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Cargar productos desde JSON
fetch("productos.json")
  .then(res => res.json())
  .then(data => {
    productos = data;
    mostrarCatalogo();
    mostrarCarrito();
  })
  .catch(() => {
    Swal.fire("Error", "No se pudieron cargar los productos.", "error");
  });

// Mostrar catálogo
function mostrarCatalogo() {
  const catalogoDiv = document.getElementById("catalogo");
  catalogoDiv.innerHTML = "";

  productos.forEach((producto, index) => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
    <img src="${producto.imagen}" alt="${producto.nombre}" class="img-producto">
    <h3>${producto.nombre}</h3>
    <p>Precio: $${producto.precio}</p>
    <button data-index="${index}">Agregar al carrito</button>
    `;
    catalogoDiv.appendChild(div);
  });

  document.querySelectorAll(".producto button").forEach(btn => {
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      agregarAlCarrito(productos[index]);
    });
  });
}

// Agregar al carrito
function agregarAlCarrito(producto) {
  carrito.push(producto);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();

  Swal.fire({
    icon: "success",
    title: "Producto agregado",
    text: `${producto.nombre} se añadió al carrito.`,
    timer: 1200,
    showConfirmButton: false
  });
}

// Mostrar carrito
function mostrarCarrito() {
  const carritoUl = document.getElementById("carrito");
  const totalSpan = document.getElementById("total");
  carritoUl.innerHTML = "";

  let total = 0;
  carrito.forEach((item, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
    ${item.nombre} - $${item.precio}
    <button class="eliminar" data-index="${i}">Eliminar</button>
    `;
    
    carritoUl.appendChild(li);
    total += item.precio;
  });

  totalSpan.textContent = total;

  document.querySelectorAll(".eliminar").forEach(btn => {
    btn.addEventListener("click", () => {
      const index = btn.getAttribute("data-index");
      eliminarDelCarrito(index);
    });
  });
}

// Eliminar producto del carrito
function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

// Calcular total (ejemplo de función escalable)
function calcularTotal() {
  return carrito.reduce((acc, p) => acc + p.precio, 0);
}

// Finalizar compra
document.getElementById("finalizar").addEventListener("click", () => {
  if (carrito.length === 0) {
    Swal.fire("Carrito vacío", "Agrega productos antes de finalizar.", "warning");
    return;
  }

  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();

  // Verificación de campos obligatorios
  if (nombre === "" || email === "") {
    Swal.fire({
      icon: "warning",
      title: "Campos incompletos",
      text: "Por favor completa tus datos antes de finalizar la compra."
    });
    return; // Se detiene el proceso si faltan datos
  }

  const total = calcularTotal();

  Swal.fire({
    icon: "success",
    title: "¡Compra realizada!",
    html: `
      <p>Gracias <strong>${nombre}</strong> por tu compra.</p>
      <p>Total: <strong>$${total}</strong></p>
      <p>Te enviaremos un recibo a <strong>${email}</strong>.</p>
    `
  });

  carrito = [];
  localStorage.removeItem("carrito");
  mostrarCarrito();
});