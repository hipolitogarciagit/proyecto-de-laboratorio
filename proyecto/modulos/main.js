import { productos } from "./datos.js";
import { renderizarProductos } from "./catalogo.js";
import { inicializarEventos } from "./eventos.js";
import { inicializarCarrito } from "./carrito.js";
import { inicializarFormulario } from "./formulario.js";

const carrito = inicializarCarrito();

renderizarProductos(productos);

inicializarEventos({
    agregarAlCarrito: carrito.agregarAlCarrito,
    cambiarCantidad: carrito.cambiarCantidad,
    eliminarDelCarrito: carrito.eliminarDelCarrito,
    vaciarCarrito: carrito.vaciarCarrito,
    finalizarCompra: carrito.finalizarCompra,
    renderizarProductos
});

inicializarFormulario({
    finalizarCompra: carrito.finalizarCompra
});