const API = "http://localhost:8080/productos";

// 🟢 CREAR
function crearProducto() {
    const nombre = document.getElementById("nombre").value;
    const precio = document.getElementById("precio").value;

    fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre: nombre,
            precio: parseFloat(precio)
        })
    })
    .then(res => res.json())
    .then(() => {
        alert("Producto creado ✅");
        cargarProductos();
    });
}

// 🔵 LISTAR
function cargarProductos() {
    fetch(API)
    .then(res => res.json())
    .then(data => {
        const lista = document.getElementById("lista");
        lista.innerHTML = "";

        data.forEach(p => {
            const li = document.createElement("li");

            li.innerHTML = `
                ${p.nombre} - $${p.precio}
                <button onclick="eliminarProducto(${p.id})">❌</button>
                <button onclick="editarProducto(${p.id}, '${p.nombre}', ${p.precio})">✏️</button>
            `;

            lista.appendChild(li);
        });
    });
}

// 🔴 ELIMINAR
function eliminarProducto(id) {
    fetch(`${API}/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        alert("Producto eliminado 🗑️");
        cargarProductos();
    });
}

// 🟡 ACTUALIZAR
function actualizarProducto(id) {
    const nombre = document.getElementById("nombre").value;
    const precio = document.getElementById("precio").value;

    fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            nombre: nombre,
            precio: parseFloat(precio)
        })
    })
    .then(res => res.json())
    .then(() => {
        alert("Producto actualizado ✏️");
        cargarProductos();
    });
}

// 🧠 CARGAR DATOS EN INPUT PARA EDITAR
function editarProducto(id, nombre, precio) {
    document.getElementById("nombre").value = nombre;
    document.getElementById("precio").value = precio;

    // Cambiar botón a actualizar
    const btn = document.getElementById("btnGuardar");
    btn.textContent = "Actualizar";
    btn.onclick = () => actualizarProducto(id);
}