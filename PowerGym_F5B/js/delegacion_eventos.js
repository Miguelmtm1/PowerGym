/**
 * PowerGym - Delegación de eventos
 * @author Miguel Ángel Tortosa Mira
 */

// Elementos del formulario
const campoFecha = document.getElementById("fecha");
const informacionFecha = document.getElementById("informacion-fecha");

// Delegación del evento click en el calendario
cuerpoCalendario.addEventListener("click", (evento) => {

    const celda = evento.target.closest("td[data-fecha]");

    // Ignorar las celdas vacías
    if (!celda) {
        return;
    }

    const estado = celda.dataset.estado;

    // Informar del motivo por el que no se puede reservar
    if (estado === "completo") {

        informacionFecha.innerHTML = `
            <div class="alert alert-danger mb-0">
                Todas las plazas de este día están ocupadas.
            </div>
        `;

        return;
    }

    if (estado === "no-disponible") {

        let motivo = "No hay sesiones disponibles para este día.";

        if (celda.dataset.fecha < formatearFecha(fechaActual)) {
            motivo = "No puedes reservar una fecha pasada.";
        } else if (festivos.includes(celda.dataset.fecha)) {
            motivo = "El gimnasio permanece cerrado por festivo.";
        } else {
            const fecha = new Date(celda.dataset.fecha + "T00:00:00");

            if (diasCierre.includes(fecha.getDay())) {
                motivo = "El gimnasio permanece cerrado este día.";
            }
        }

        informacionFecha.innerHTML = `
            <div class="alert alert-warning mb-0">
                ${motivo}
            </div>
        `;

        return;
    }

    // Eliminar la selección anterior
    cuerpoCalendario.querySelectorAll(".dia-seleccionado")
        .forEach(dia => {
            dia.classList.remove("dia-seleccionado");
        });

    // Marcar la fecha seleccionada
    celda.classList.add("dia-seleccionado");

    // Rellenar el campo de fecha
    campoFecha.value = celda.dataset.fecha;

    // Mostrar la fecha seleccionada
    const partes = celda.dataset.fecha.split("-");

    console.log("Día seleccionado: " +
    partes[2] + "/" + partes[1] + "/" + partes[0]);

    informacionFecha.innerHTML = `
        <p class="fw-semibold mb-2">
            Fecha seleccionada:
            ${partes[2]}/${partes[1]}/${partes[0]}
        </p>
        <p class="mb-2">Franjas disponibles:</p>
    `;

    // Obtener los horarios disponibles
    const franjas = obtenerFranjasDisponibles(
        celda.dataset.fecha
    );

    const lista = document.createElement("ul");
    lista.classList.add("list-unstyled", "mb-0");

    // Mostrar cada franja disponible
    franjas.forEach(franja => {

        const elemento = document.createElement("li");

        elemento.innerHTML = `
            <i class="bi bi-check-circle text-success me-2"></i>
            Spinning | ${franja.hora_inicio} - ${franja.hora_fin}
        `;

        lista.appendChild(elemento);
    });

    informacionFecha.appendChild(lista);

    // Actualizar el desplegable de actividad y horario
    const selectorActividad = document.getElementById("actividad");

    selectorActividad.innerHTML = `
        <option value="" selected disabled>
            Selecciona un horario
        </option>
    `;

    franjas.forEach(franja => {

        const opcion = document.createElement("option");

        opcion.value = franja.id_sesion;

        opcion.textContent =
            "Spinning | " +
            franja.hora_inicio + " - " +
            franja.hora_fin;

        selectorActividad.appendChild(opcion);
    });

    selectorActividad.disabled = franjas.length === 0;
});

// Resaltar los días reservables al pasar el ratón
cuerpoCalendario.addEventListener("mouseover", (evento) => {

    const celda = evento.target.closest("td[data-fecha]");

    if (!celda) {
        return;
    }

    if (celda.dataset.estado === "disponible" ||
        celda.dataset.estado === "parcial") {

        celda.classList.add("dia-resaltado");
    }
});

// Eliminar el resaltado al retirar el ratón
cuerpoCalendario.addEventListener("mouseout", (evento) => {

    const celda = evento.target.closest("td[data-fecha]");

    if (celda) {
        celda.classList.remove("dia-resaltado");
    }
});

// Validar el formulario antes de enviar la reserva
const formularioReserva = campoFecha.closest("form");

formularioReserva.addEventListener("submit", (evento) => {

    const actividad = document.getElementById("actividad");

    const franjas = obtenerFranjasDisponibles(campoFecha.value);

    const horarioValido = franjas.some(franja =>
        String(franja.id_sesion) === actividad.value
    );

    if (!campoFecha.value || !horarioValido) {

        evento.preventDefault();

        informacionFecha.innerHTML = `
            <div class="alert alert-warning mb-0">
                Selecciona una fecha y un horario disponible
                antes de continuar.
            </div>
        `;
    }
});