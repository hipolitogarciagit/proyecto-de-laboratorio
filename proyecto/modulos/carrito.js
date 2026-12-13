import { productos } from "./datos.js";
import {
    claveCarrito,
    formatoPrecio,
    cargarDesdeAlmacenamiento,
    guardarEnAlmacenamiento,
    mostrarNotificacion
} from "./helpers.js";

export function inicializarCarrito() {
    const listaCarrito = document.querySelector("#lista-carrito");
    const totalCarrito = document.querySelector("#total-carrito");
    const contadorCarrito = document.querySelector("#contador-carrito");

    let carrito = cargarCarrito();

    function cargarCarrito() {
        const carritoGuardado = cargarDesdeAlmacenamiento(claveCarrito);

        if (!Array.isArray(carritoGuardado)) {
            return [];
        }

        return carritoGuardado.filter((articulo) =>
            productos.some((producto) => producto.id === articulo.id) &&
            Number.isInteger(articulo.cantidad) &&
            articulo.cantidad > 0
        );
    }

    function guardarCarrito() {
        guardarEnAlmacenamiento(claveCarrito, carrito);
    }

    function renderizarCarrito() {
        const cantidadTotal = carrito.reduce(
            (total, articulo) => total + articulo.cantidad,
            0
        );
        const precioTotal = carrito.reduce((total, articulo) => {
            const producto = productos.find((actual) => actual.id === articulo.id);
            return total + producto.precio * articulo.cantidad;
        }, 0);

        contadorCarrito.textContent = cantidadTotal;
        totalCarrito.textContent = `Total: ${formatoPrecio.format(precioTotal)}`;

        if (carrito.length === 0) {
            listaCarrito.innerHTML = "<li>Tu carrito esta vacio.</li>";
            return;
        }

        listaCarrito.innerHTML = carrito.map((articulo) => {
            const producto = productos.find((actual) => actual.id === articulo.id);
            return `
                <li class="articulo-carrito">
                    <div class="informacion-articulo-carrito">
                        <strong>${producto.nombre}</strong>
                        <span>${formatoPrecio.format(producto.precio)} c/u</span>
                        <span>Subtotal: ${formatoPrecio.format(producto.precio * articulo.cantidad)}</span>
                    </div>
                    <div class="controles-articulo-carrito" aria-label="Cantidad de ${producto.nombre}">
                        <button type="button" data-accion="disminuir" data-id-producto="${producto.id}" aria-label="Disminuir ${producto.nombre}">−</button>
                        <span>${articulo.cantidad}</span>
                        <button type="button" data-accion="aumentar" data-id-producto="${producto.id}" aria-label="Aumentar ${producto.nombre}">+</button>
                        <button type="button" data-accion="eliminar" data-id-producto="${producto.id}">Eliminar</button>
                    </div>
                </li>
            `;
        }).join("");
    }

    function actualizarCarrito() {
        guardarCarrito();
        renderizarCarrito();
    }

    function agregarAlCarrito(idProducto) {
        const articuloExistente = carrito.find((articulo) => articulo.id === idProducto);

        if (articuloExistente) {
            articuloExistente.cantidad += 1;
        } else {
            carrito.push({ id: idProducto, cantidad: 1 });
        }

        actualizarCarrito();
    }

    function cambiarCantidad(idProducto, cambio) {
        const articulo = carrito.find((actual) => actual.id === idProducto);
        if (!articulo) {
            return;
        }

        articulo.cantidad += cambio;
        if (articulo.cantidad <= 0) {
            eliminarDelCarrito(idProducto);
            return;
        }

        actualizarCarrito();
    }

    function eliminarDelCarrito(idProducto) {
        const producto = productos.find((actual) => actual.id === idProducto);
        carrito = carrito.filter((actual) => actual.id !== idProducto);
        actualizarCarrito();

        if (producto) {
            mostrarNotificacion(`${producto.nombre} fue quitado del carrito.`);
        }
    }

    function vaciarCarrito(mostrarMensaje = true) {
        if (carrito.length === 0) {
            if (mostrarMensaje) {
                mostrarNotificacion("El carrito ya está vacío.");
            }
            return;
        }

        carrito = [];
        actualizarCarrito();

        if (mostrarMensaje) {
            mostrarNotificacion("El carrito quedó vacío.");
        }
    }

    function finalizarCompra() {
        if (carrito.length === 0) {
            mostrarNotificacion("Agrega productos al carrito antes de finalizar la compra.");
            return false;
        }

        const resumenCompra = totalCarrito.textContent;
        vaciarCarrito(false);
        mostrarNotificacion(`¡Gracias por tu compra! ${resumenCompra}`);
        return true;
    }

    renderizarCarrito();

    return {
        agregarAlCarrito,
        cambiarCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
        finalizarCompra
    };
}
