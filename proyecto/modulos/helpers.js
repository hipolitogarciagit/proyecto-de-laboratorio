export const claveCarrito = "tienda-perfumes-carrito";

export const formatoPrecio = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
});

let tiempoNotificacion;

export function mostrarNotificacion(mensaje) {
    const notificacion = document.querySelector("#notificacion");

    if (!notificacion) {
        return;
    }

    notificacion.textContent = mensaje;
    notificacion.classList.add("is-visible");

    clearTimeout(tiempoNotificacion);
    tiempoNotificacion = setTimeout(() => {
        notificacion.classList.remove("is-visible");
    }, 2500);
}

export function cargarDesdeAlmacenamiento(clave) {
    try {
        const valorGuardado = localStorage.getItem(clave);
        return valorGuardado ? JSON.parse(valorGuardado) : null;
    } catch (error) {
        console.error("No se pudo cargar el dato guardado:", error);
        return null;
    }
}

export function guardarEnAlmacenamiento(clave, valor) {
    try {
        localStorage.setItem(clave, JSON.stringify(valor));
    } catch (error) {
        console.error("No se pudo guardar el dato:", error);
    }
}
