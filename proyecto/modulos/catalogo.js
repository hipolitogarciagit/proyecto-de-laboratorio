import { productos } from "./datos.js";
import { esFavorito } from "./helpers.js";

// Busca el contenedor donde se mostraran las tarjetas del catalogo.
const contenedorProductos = document.querySelector("#contenedor-productos");

// Configura el formato de precios en pesos argentinos.
const formatoPrecioProductos = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0
});

// Genera las tarjetas del catalogo a partir del arreglo de datos.js.
export function renderizarProductos(listaProductos) {
    if (listaProductos.length === 0) {
        contenedorProductos.innerHTML = `
            <p class="mensaje-sin-resultados" role="status">
                No hay productos que coincidan con la búsqueda.
            </p>
        `;
        return;
    }
    contenedorProductos.innerHTML = listaProductos.map((producto) => `
        <article class="tarjeta-producto">
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p class="precio-producto">${formatoPrecioProductos.format(producto.precio)}</p>
            <button
                type="button"
                class="boton-favorito ${esFavorito(producto.id) ? "activo" : ""}"
                data-accion="favorito"
                data-id-producto="${producto.id}"
                aria-label="${esFavorito(producto.id) ? "Quitar" : "Agregar"} ${producto.nombre} ${esFavorito(producto.id) ? "de" : "a"} favoritos"
                aria-pressed="${esFavorito(producto.id)}"
            >
                ${esFavorito(producto.id) ? "★" : "☆"} Favorito
            </button>
            <button type="button" data-accion="agregar" data-id-producto="${producto.id}">
                Agregar al carrito
            </button>
        </article>
    `).join("");
}
