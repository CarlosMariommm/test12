// La URL base de tu recurso de clientes
const API_URL = "http://localhost:8080/api/clientes";

export async function getClientes() {
    const res = await fetch(`${API_URL}/getAllClientes`);
    return res.json();
}

// Esto es para el buscador (GET a la URL base también es válido aquí)
export async function getClientesListar() {
    const res = await fetch(`${API_URL}/list`); // Esta puede ser una ruta especial, la dejamos por si acaso
    return res.json();
}

// CORRECCIÓN: Se añade el parámetro 'dui' a la función
export async function getClientesDUI(dui) {
    const res = await fetch(`${API_URL}/dui/${dui}`);
    return res.json();
}

export async function createCliente(data) {
    // POST a la URL base para crear
    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
}

export async function updateCliente(id, data) {
    // PUT a la URL base + el ID para actualizar
    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
}

export async function deleteCliente(id) {
    // DELETE a la URL base + el ID para eliminar
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
}