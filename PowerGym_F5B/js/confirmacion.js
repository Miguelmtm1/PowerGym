/**
 * PowerGym - Confirmación de reserva
 * @author Miguel Ángel Tortosa Mira
 */

// Obtener los datos enviados desde el formulario
const parametros = new URLSearchParams(window.location.search);

const idSesion = Number(parametros.get("actividad"));
const fechaReserva = parametros.get("fecha");

// Buscar la sesión seleccionada
const sesion = sesiones.find(sesion =>
    sesion.id_sesion === idSesion &&
    sesion.fecha === fechaReserva
);

if (sesion) {

    const actividad = actividades.find(actividad =>
        actividad.id_actividad === sesion.id_actividad
    );

    const fecha = new Date(fechaReserva + "T00:00:00");

    document.getElementById("resumen-actividad").textContent =
        actividad.nombre;

    document.getElementById("resumen-dia").textContent =
        fecha.toLocaleDateString("es-ES", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("resumen-horario").textContent =
        sesion.hora_inicio + " - " + sesion.hora_fin;

} else {

    window.location.href = "reserva.html";
}