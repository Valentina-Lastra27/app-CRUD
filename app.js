
// GET - CARGAR USUARIOS
async function cargarUsuarios() {
  try {
    const res = await fetch('https://dummyjson.com/users');
    const data = await res.json();

    const lista = document.getElementById('lista');
    lista.innerHTML = '';

    data.users.forEach(user => {
      const li = document.createElement('li');

      li.innerHTML = `
        ${user.id} - ${user.firstName} ${user.lastName}
        <button onclick="editarUsuario(${user.id})">Editar</button>
        <button onclick="eliminarUsuario(${user.id})">Eliminar</button>
      `;

      lista.appendChild(li);
    });

  } catch (error) {
    console.error(error);
  }
}


// POST - CREAR
async function crearUsuario() {
  const nombre = document.getElementById('nombre').value;
  const apellido = document.getElementById('apellido').value;

  if (!nombre || !apellido) {
    mostrarMensaje("Completa todos los campos", "red");
    return;
  }

  const res = await fetch('https://dummyjson.com/users/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: nombre,
      lastName: apellido
    })
  });

  const data = await res.json();

  mostrarMensaje("Usuario creado ID: " + data.id, "green");
}


// PUT - EDITAR
async function editarUsuario(id) {
  const nuevoNombre = prompt("Nuevo nombre:");

  if (!nuevoNombre) return;

  await fetch(`https://dummyjson.com/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: nuevoNombre
    })
  });

  mostrarMensaje("Usuario actualizado", "blue");
}


// DELETE - ELIMINAR
async function eliminarUsuario(id) {
  await fetch(`https://dummyjson.com/users/${id}`, {
    method: 'DELETE'
  });

  mostrarMensaje("Usuario eliminado", "orange");
}


// MENSAJES
function mostrarMensaje(texto, color) {
  const mensaje = document.getElementById('mensaje');
  mensaje.textContent = texto;
  mensaje.style.color = color;
}