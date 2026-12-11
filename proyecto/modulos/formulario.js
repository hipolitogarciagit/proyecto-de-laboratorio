export function inicializarFormulario({ finalizarCompra }) {
    const formulario = document.querySelector("#formulario-compra");

    if (!formulario) {
        return;
    }

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const nombre = formulario.elements.nombre.value.trim();
        const email = formulario.elements.email.value.trim();
        const telefono = formulario.elements.telefono.value.trim();
        const direccion = formulario.elements.direccion.value.trim();

        const errores = {
            nombre: nombre.length >= 3 ? "" : "Ingresa tu nombre completo.",
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Ingresa un email válido.",
            telefono: /^\d{7,15}$/.test(telefono) ? "" : "Ingresa un teléfono de 7 a 15 dígitos.",
            direccion: direccion.length >= 5 ? "" : "Ingresa una dirección válida."
        };

        Object.entries(errores).forEach(([campo, mensaje]) => {
            const mensajeError = formulario.querySelector(`[data-error="${campo}"]`);
            mensajeError.textContent = mensaje;
        });

        if (Object.values(errores).some((mensaje) => mensaje !== "")) {
            return;
        }

        if (finalizarCompra()) {
            formulario.reset();
        }
    });
}
