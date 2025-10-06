const API_URL = "http://10.10.0.97:8080/api/pedidos";


export async function getPedidos(page = 0, size = 10) {
    const res = await fetch(`${API_URL}/getAllPedidos?page=${page}&size=${size}`);
    if (!res.ok) throw new Error("No se pudieron obtener los pedidos.");
    return res.json();
}

export async function getPedidosLista() {
    const res = await fetch(`${API_URL}/list`);
    if (!res.ok) throw new Error("No se pudo obtener la lista de pedidos.");
    return res.json();
}

export async function getPedidosCombo() {
    const res = await fetch(`${API_URL}/combo`);
    if (!res.ok) throw new Error("No se pudo obtener el combo de pedidos.");
    return res.json();
}

export async function getPedidoById(id) {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error(`No se pudo obtener el pedido con ID ${id}.`);
    return res.json();
}

export async function createPedido(data) {
    const res = await fetch(`${API_URL}/newPedido`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Error al crear el pedido.");
}

export async function updatePedido(id, data) {
    const res = await fetch(`${API_URL}/updatePedido/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Error al actualizar el pedido.");
}

export async function deletePedido(id) {
    const res = await fetch(`${API_URL}/deletePedido/${id}`, {
        method: "DELETE",
    });
    if (!res.ok) throw new Error("Error al eliminar el pedido.");
}