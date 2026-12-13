export function inicializarFormulario({ finalizarCompra }) {
    const formulario = document.querySelector("#formulario-compra");

    if (!formulario) {
        return;
    }

    const botonConfirmar = formulario.querySelector("#boton-confirmar-compra");
    const spinner = formulario.querySelector("#spinner-compra");
    let compraEnProceso = false;

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        if (compraEnProceso) {
            return;
        }

        const nombre = formulario.elements.nombre.value.trim();
        const email = formulario.elements.email.value.trim();
        const telefono = formulario.elements.telefono.value.trim();
        const direccion = formulario.elements.direccion.value.trim();

        const errores = {
            nombre: nombre.length >= 3 ? "" : "Ingresa tu nombre completo.",
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Ingresa un email valido.",
            telefono: /^\d{7,15}$/.test(telefono) ? "" : "Ingresa un telefono de 7 a 15 digitos.",
            direccion: direccion.length >= 5 ? "" : "Ingresa una direccion valida."
        };

        Object.entries(errores).forEach(([campo, mensaje]) => {
            const mensajeError = formulario.querySelector(`[data-error="${campo}"]`);
            mensajeError.textContent = mensaje;
        });

        if (Object.values(errores).some((mensaje) => mensaje !== "")) {
            return;
        }

        compraEnProceso = true;
        botonConfirmar.disabled = true;
        botonConfirmar.textContent = "Procesando...";
        formulario.setAttribute("aria-busy", "true");
        spinner.hidden = false;

        setTimeout(() => {
            const compraExitosa = finalizarCompra();

            spinner.hidden = true;
            botonConfirmar.disabled = false;
            botonConfirmar.textContent = "Confirmar compra";
            formulario.removeAttribute("aria-busy");
            compraEnProceso = false;

            if (compraExitosa) {
                formulario.reset();
                formulario.querySelectorAll(".error-campo").forEach((mensajeError) => {
                    mensajeError.textContent = "";
                });
            }
        }, 1200);
    });
}
