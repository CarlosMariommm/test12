import {
  getClientes,
  createCliente,
  updateCliente,
  deleteCliente,
} from "../Services/servicesClientes.js";

document.addEventListener("DOMContentLoaded", () => {
  // --- SELECTORES DE ELEMENTOS ---
  const tableBody = document.getElementById("tabla-clientes");
  const form = document.getElementById("form-cliente");
  const modal = new bootstrap.Modal(document.getElementById("modal-cliente"));
  const lbModal = document.getElementById("modal-cliente-titulo");
  const btnAdd = document.getElementById("btn-show-modal-cliente");

  // Elementos para la navegación y notificaciones
  const sectionClientes = document.getElementById('section-clientes');
  const sectionPedidos = document.getElementById('section-pedidos');
  const navClientes = document.getElementById('nav-clientes');
  const navPedidos = document.getElementById('nav-pedidos');
  const notificacion = document.getElementById('notificacion');
  const notificacionMensaje = document.getElementById('notificacion-mensaje');
  let notificationTimeout;

  // --- CARGA INICIAL ---
  loadClientes();
  actualizarNavegacion('clientes'); // Inicia en la vista de clientes

  // --- MANEJO DE EVENTOS ---

  // Botón para ABRIR modal de "Agregar Cliente"
  btnAdd.addEventListener("click", () => {
    form.reset();
    document.getElementById("cliente-id-editar").value = ""; // Limpia el ID para asegurar que sea una creación
    lbModal.textContent = "Agregar Cliente";
    modal.show();
  });

  // Botones para CANCELAR en los modales
  document.querySelectorAll('.btn-cancelar').forEach(btn => {
      btn.addEventListener('click', () => {
          modal.hide(); // Asume que todos los cancelar cierran el modal principal
      });
  });

  // Envío del FORMULARIO para crear/editar cliente
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("cliente-id-editar").value;
    const data = {
      nombre: document.getElementById("cliente-nombre").value.trim(),
      dui: document.getElementById("cliente-dui").value.trim(),
      telefono: document.getElementById("cliente-telefono").value.trim(),
      fechaNacimiento: document.getElementById("cliente-nacimiento").value.trim(),
    };

    try {
      if (id) {
        await updateCliente(id, data);
        mostrarNotificacion('Cliente actualizado correctamente.', 'success');
      } else {
        await createCliente(data);
        mostrarNotificacion('Cliente agregado correctamente.', 'success');
      }
      modal.hide();
      await loadClientes();
    } catch (err) {
      console.error("Error al guardar el cliente: ", err);
      mostrarNotificacion('Error al guardar el cliente.', 'error');
    }
  });

  // Eventos para la NAVEGACIÓN principal
  navClientes.addEventListener('click', (e) => { e.preventDefault(); actualizarNavegacion('clientes'); });
  navPedidos.addEventListener('click', (e) => { e.preventDefault(); actualizarNavegacion('pedidos'); });


  // --- FUNCIONES ---

  // Función para CARGAR Y MOSTRAR los clientes en la tabla
  async function loadClientes() {
    try {
      const clientes = await getClientes();
      tableBody.innerHTML = "";

      if (!clientes || clientes.length === 0) {
        tableBody.innerHTML =
          '<tr><td colspan="6" class="text-center">Actualmente no hay clientes registrados</td></tr>';
        return;
      }

      clientes.forEach((cli) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${cli.id}</td>
          <td>${cli.nombre}</td>
          <td>${cli.dui || "No asignado"}</td>
          <td>${cli.telefono || "No asignado"}</td>
          <td>${cli.fechaNacimiento || "No asignada"}</td>
          <td>
            <div class="flex justify-center items-center gap-2">
              <button class="btn-editar-cliente text-blue-600 hover:text-blue-800 p-2 rounded-full hover:bg-blue-100 transition-colors" data-id="${cli.id}">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.536L16.732 3.732z" /></svg>
              </button>
              <button class="btn-eliminar-cliente text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-100 transition-colors" data-id="${cli.id}" data-nombre="${cli.nombre}">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          </td>
        `;

        // Evento para el botón EDITAR
        tr.querySelector(".btn-editar-cliente").addEventListener("click", () => {
          const clienteParaEditar = clientes.find(c => c.id == cli.id);
          if (clienteParaEditar) {
            document.getElementById("cliente-id-editar").value = clienteParaEditar.id;
            document.getElementById("cliente-nombre").value = clienteParaEditar.nombre;
            document.getElementById("cliente-dui").value = clienteParaEditar.dui;
            document.getElementById("cliente-telefono").value = clienteParaEditar.telefono;
            document.getElementById("cliente-nacimiento").value = clienteParaEditar.fechaNacimiento;
            lbModal.textContent = "Editar Cliente";
            modal.show();
          }
        });

        // Evento para el botón ELIMINAR
        tr.querySelector(".btn-eliminar-cliente").addEventListener("click", async (e) => {
          const nombre = e.currentTarget.dataset.nombre;
          if (confirm(`¿Estás seguro de que quieres eliminar a ${nombre}?`)) {
            try {
              await deleteCliente(cli.id);
              mostrarNotificacion('Cliente eliminado.', 'success');
              await loadClientes();
            } catch (err) {
              console.error("Error al eliminar el cliente: ", err);
              mostrarNotificacion('Error al eliminar el cliente.', 'error');
            }
          }
        });
        tableBody.appendChild(tr);
      });
    } catch (err) {
      console.error("Error cargando clientes: ", err);
      tableBody.innerHTML =
        '<tr><td colspan="6" class="text-center text-danger">Error al cargar los datos. Verifique la conexión con la API.</td></tr>';
    }
  }

  // Función para MOSTRAR NOTIFICACIONES
  function mostrarNotificacion(mensaje, tipo = 'error') {
    clearTimeout(notificationTimeout);
    notificacion.className = 'fixed top-5 right-5 p-4 rounded-lg text-white shadow-lg transform transition-all duration-300'; // Reset classes
    
    if (tipo === 'success') {
        notificacion.classList.add('bg-green-500');
    } else {
        notificacion.classList.add('bg-red-500');
    }
    
    notificacionMensaje.textContent = mensaje;
    notificacion.classList.remove('translate-x-[120%]', 'opacity-0');

    notificationTimeout = setTimeout(() => {
        notificacion.classList.add('translate-x-[120%]', 'opacity-0');
    }, 3000);
  }

  // Función para CAMBIAR DE VISTA (Clientes/Pedidos)
  function actualizarNavegacion(vistaActiva) {
    if (vistaActiva === 'clientes') {
        sectionClientes.classList.remove('hidden');
        sectionPedidos.classList.add('hidden');
        navClientes.classList.add('active-nav');
        navPedidos.classList.remove('active-nav');
    } else {
        sectionPedidos.classList.remove('hidden');
        sectionClientes.classList.add('hidden');
        navPedidos.classList.add('active-nav');
        navClientes.classList.remove('active-nav');
    }
  }
});