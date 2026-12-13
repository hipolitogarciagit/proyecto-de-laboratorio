
import { productos } from "./datos.js";
import {
    alternarFavorito,
    mostrarNotificacion
} from "./helpers.js";

export function inicializarEventos({
    agregarAlCarrito,
    cambiarCantidad,
    eliminarDelCarrito,
    vaciarCarrito,
    renderizarProductos
    
}) {
    // Busca los contenedores donde se manejaran los eventos delegados.
    const contenedorEventosProductos = document.querySelector("#contenedor-productos");
    const contenedorFiltros = document.querySelector(".filtros__categorias");
    const entradaBusqueda = document.querySelector("#busqueda-productos");
    const contenedorEventosCarrito = document.querySelector("#lista-carrito");
    const contenedorAccionesCarrito = document.querySelector(".acciones-carrito");
    const botonTema = document.querySelector("#boton-tema");
    const claveTemaAlmacenamiento = "tienda-perfumes-tema";

    // Aplica el tema y actualiza el texto y estado accesible del boton.
    function aplicarTema(esOscuro) {
        document.body.dataset.tema = esOscuro ? "oscuro" : "claro";
        botonTema.textContent = esOscuro ? "Modo claro" : "Modo oscuro";
        botonTema.setAttribute("aria-pressed", String(esOscuro));
    }

    // Recupera el tema elegido anteriormente.
    try {
        aplicarTema(localStorage.getItem(claveTemaAlmacenamiento) === "oscuro");
    } catch (error) {
        console.error("No se pudo cargar el tema guardado:", error);
        aplicarTema(false);
    }

    // Cambia entre tema claro y oscuro y guarda la preferencia.
    botonTema.addEventListener("click", () => {
        const esOscuro = document.body.dataset.tema !== "oscuro";
        aplicarTema(esOscuro);

        try {
            localStorage.setItem(claveTemaAlmacenamiento, esOscuro ? "oscuro" : "claro");
        } catch (error) {
            console.error("No se pudo guardar el tema:", error);
        }
    });
    // Un solo listener gestiona los botones de todas las tarjetas del catalogo.
    contenedorEventosProductos.addEventListener("click", (evento) => {
        const boton = evento.target.closest("button[data-accion]");
        if (!boton || !contenedorEventosProductos.contains(boton)) {
            return;
        }

        const idProducto = Number(boton.dataset.idProducto);
        const producto = productos.find((actual) => actual.id === idProducto);

        if (boton.dataset.accion === "favorito") {
            const agregado = alternarFavorito(idProducto);
            boton.classList.toggle("activo", agregado);
            boton.textContent = `${agregado ? "★" : "☆"} Favorito`;
            boton.setAttribute("aria-pressed", String(agregado));
            boton.setAttribute(
                "aria-label",
                `${agregado ? "Quitar" : "Agregar"} ${producto.nombre} ${agregado ? "de" : "a"} favoritos`
            );
            mostrarNotificacion(
                agregado
                    ? `${producto.nombre} fue agregado a favoritos.`
                    : `${producto.nombre} fue quitado de favoritos.`
            );
        } else if (boton.dataset.accion === "agregar") {
            agregarAlCarrito(idProducto);

            mostrarNotificacion(
                `${producto.nombre} se agregó al carrito.`
            );
        }
    });

    // Un solo listener gestiona los botones de cantidad y eliminacion del carrito.
    contenedorEventosCarrito.addEventListener("click", (evento) => {
        const boton = evento.target.closest("button[data-accion]");
        if (!boton || !contenedorEventosCarrito.contains(boton)) {
            return;
        }

        const idProducto = Number(boton.dataset.idProducto);
        if (boton.dataset.accion === "aumentar") {
            cambiarCantidad(idProducto, 1);
        } else if (boton.dataset.accion === "disminuir") {
            cambiarCantidad(idProducto, -1);
        } else if (boton.dataset.accion === "eliminar") {
            eliminarDelCarrito(idProducto);
        }
    });

    // Un listener gestiona las acciones generales del carrito.
    contenedorAccionesCarrito.addEventListener("click", (evento) => {
        const boton = evento.target.closest("button[data-accion]");
        if (!boton || !contenedorAccionesCarrito.contains(boton)) {
            return;
        }

        if (boton.dataset.accion === "vaciar") {
            vaciarCarrito();
        } 
    });

    let categoriaActiva = "todos";
    let textoBusqueda = "";
    let tiempoBusqueda;

    function aplicarFiltros() {
        const textoNormalizado = textoBusqueda.trim().toLocaleLowerCase("es");

        const productosFiltrados = productos.filter((producto) => {
            const coincideCategoria =
                categoriaActiva === "todos" ||
                producto.categoria === categoriaActiva;
            const coincideBusqueda =
                textoNormalizado === "" ||
                producto.nombre
                    .toLocaleLowerCase("es")
                    .includes(textoNormalizado);

            return coincideCategoria && coincideBusqueda;
        });

        renderizarProductos(productosFiltrados);
    }

    // Un solo listener gestiona los filtros y sus botones descendientes.
    contenedorFiltros.addEventListener("click", (evento) => {
        const boton = evento.target.closest(".filtros__btn");
        if (!boton || !contenedorFiltros.contains(boton)) {
            return;
        }

        categoriaActiva = boton.dataset.categoria;
        aplicarFiltros();

        contenedorFiltros.querySelectorAll(".filtros__btn").forEach((botonFiltro) => {
            const estaActivo = botonFiltro === boton;
            botonFiltro.classList.toggle("activo", estaActivo);
            botonFiltro.setAttribute("aria-pressed", String(estaActivo));
        });
    });

    entradaBusqueda.addEventListener("input", (evento) => {
        const textoIngresado = evento.target.value;
        clearTimeout(tiempoBusqueda);

        tiempoBusqueda = setTimeout(() => {
            textoBusqueda = textoIngresado;
            aplicarFiltros();
        }, 300);
    });
}
