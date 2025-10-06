import {
  getClientes,
  createCliente,
  updateCliente,
  deleteCliente
  
} from "../Services/servicesClientes.js";

document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.querySelector("#clientesTable tbody");
  const form = document.getElementById("clienteForm");
  const modal = new bootstrap.Modal(document.getElementById("clienteModal"));
  const lbModal = document.getElementById("clienteModalLabel");
  const btnAdd = document.getElementById("btnAddCliente");

  loadClientes();

  btnAdd.addEventListener("click", () => {
    form.reset();
    form.categoryId.value = "";
    lbModal.textContent = "Agregar Cliente";
    modal.show();
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = form.categoryId.value;

    const data = {
      nombre: form.clienteNombre.value.trim(),
      dui: form.clienteDui.value.trim(),
      telefono: form.clienteTelefono.value.trim(),
      fechaNacimiento: form.clienteFechaNacimiento.value.trim()
    };

    try {
      if (id) {
        await updateCliente(id, data);
      } else {
        await createCliente(data);
      }
      modal.hide();
      await loadClientes();
    } catch (err) {
      console.error("Error al guardar el cliente: ", err);
    }
  });

  async function loadClientes() {
    try {
      const categories = await getClientes();
      tableBody.innerHTML = "";

      if (!clientes || clientes.length == 0) {
        tableBody.innerHTML =
          '<tr><td colspan="6" class="text-center">Actualmente no hay clientes registrados</td></tr>';
        return;
      }

      clientes.forEach((ped) => {
        const tr = document.createElement("tr");

        // Columna ID
        const tdId = document.createElement("td");
        tdId.textContent = cliente.id;

        // Columna Nombre
        const tdNombre = document.createElement("td");
        tdNombre.textContent = cli.nombre;

        // Columna DUI
        const tdDUI = document.createElement("td");
        tdDesc.textContent =
          cli.dui || "DUI no asignado";

        // Columna ID
        const tdTel = document.createElement("td");
        tdId.textContent = cli.telefono;

        // Columna Fecha de nacimiento
        const tdFecha = document.createElement("td");
        tdFecha.textContent = cli.fechaNacimiento || "";

        // Columna Botones (aquí sí usamos innerHTML, pero con contenido fijo/seguro)
        const tdBtns = document.createElement("td");
        tdBtns.innerHTML = `
          <div class="d-flex justify-content-center gap-2">
            <button class="btn btn-sm btn-outline-primary edit-btn" data-id="${cliente.id}">
                <i class="bi bi-pencil-fill"></i>
              </button>
              <button class="btn btn-sm btn-outline-danger delete-btn" data-id="${cliente.id}">
                <i class="bi bi-trash-fill"></i>
              </button>
            </div>
        `;

        // Eventos
        tdBtns.querySelector(".edit-btn").addEventListener("click", () => {
          form.clienteId.value = cli.idCategoria;
          form.clienteNombre.value = cli.nombreCategoria;
          form.clienteDui.value = cli.dui;
          form.clienteTelefono.value = cli.telefono;
          form.clienteFechaNacimiento.value = cli.fechaNacimiento;
          lbModal.textContent = "Editar Cliente";
          modal.show();
        });

        tdBtns.querySelector(".delete-btn").addEventListener("click", async () => {
          if (confirm(`¿Estás seguro de que quieres eliminar a ${cliente.nombre}?`)) {
            try {
                await deleteCliente(cli.id);
            await loadClientes();
          } catch(err) {
            console.error("Error al eliminar el cliente: ", err);
            }
          }
        });

        // Agregar todo al tr
        tr.appendChild(tdId);
        tr.appendChild(tdNombre);
        tr.appendChild(tdDui);
        tr.appendChild(tdTelefono);
        tr.appendChild(tdFechaNacimiento);
        tr.appendChild(tdBtns);

        tableBody.appendChild(tr);
      });
    } catch (err) {
      console.error("Error cargando clientes: ", err);
      tableBody.innerHTML =
        '<tr><td colspan="6" class="text-center text-danger">Error al cargar los datos. Verifique la conexión con la API.</td></tr>';
    }
  }
});
