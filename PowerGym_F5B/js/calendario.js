/**
 * PowerGym - Calendario de disponibilidad
 * @author Miguel Ángel Tortosa Mira
 */

// Obtener la fecha actual
const fechaActual = new Date();
const anioActual = fechaActual.getFullYear();
const mesActual = fechaActual.getMonth();
const diaActual = fechaActual.getDate();

// Mes y año que se muestran en el calendario
let mesVisible = mesActual;
let anioVisible = anioActual;

// Nombres de los meses
const nombresMeses = [
    "Enero", "Febrero", "Marzo", "Abril",
    "Mayo", "Junio", "Julio", "Agosto",
    "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

// Elementos del HTML
const selectorMes = document.getElementById("mes");
const selectorAnio = document.getElementById("anio");
const cuerpoCalendario = document.getElementById("dias-calendario");

// Rellenar el desplegable de meses
nombresMeses.forEach((nombre, indice) => {
    const opcion = document.createElement("option");

    opcion.value = indice;
    opcion.textContent = nombre;

    selectorMes.appendChild(opcion);
});

// Rellenar el desplegable de años
for (let anio = anioActual - 5; anio <= anioActual + 5; anio++) {
    const opcion = document.createElement("option");

    opcion.value = anio;
    opcion.textContent = anio;

    selectorAnio.appendChild(opcion);
}

// Generar el calendario
function generarCalendario() {

    cuerpoCalendario.innerHTML = "";

    selectorMes.value = mesVisible;
    selectorAnio.value = anioVisible;

    // Calcular el primer día del mes
    const primerDia = new Date(anioVisible, mesVisible, 1);

    // Adaptar la semana para que empiece en lunes
    const inicioSemana = (primerDia.getDay() + 6) % 7;

    // Calcular el número de días del mes
    const totalDias = new Date(
        anioVisible, mesVisible + 1, 0
    ).getDate();

    let dia = 1;

    // Crear las filas del calendario
    for (let fila = 0; fila < 6 && dia <= totalDias; fila++) {

        const tr = document.createElement("tr");

        for (let columna = 0; columna < 7; columna++) {

            const td = document.createElement("td");

            if ((fila === 0 && columna < inicioSemana) ||
                dia > totalDias) {

                td.textContent = "";

            } else {

                // Obtener la fecha y su disponibilidad
                const fechaDia = new Date(
                    anioVisible, mesVisible, dia
                );

                const estado = obtenerEstadoDia(fechaDia);

                // Símbolos de disponibilidad
                const simbolos = {
                    "disponible": "✓",
                    "parcial": "!",
                    "completo": "×",
                    "no-disponible": "—"
                };

                // Guardar los datos del día
                td.dataset.fecha = formatearFecha(fechaDia);
                td.dataset.estado = estado;

                // Recuperar la fecha seleccionada al cambiar de mes
                if (document.getElementById("fecha").value === td.dataset.fecha &&
                    (estado === "disponible" || estado === "parcial")) {

                    td.classList.add("dia-seleccionado");
                }

                // Aplicar la clase CSS correspondiente
                td.classList.add("estado-" + estado);

                // Mostrar el número y el símbolo
                td.innerHTML = `
                    <span class="numero-dia">${dia}</span>
                    <span class="simbolo-estado">${simbolos[estado]}</span>
                `;

                // Marcar el día actual
                if (dia === diaActual &&
                    mesVisible === mesActual &&
                    anioVisible === anioActual) {

                    td.classList.add("dia-actual");
                }

                dia++;
            }

            tr.appendChild(td);
        }

        cuerpoCalendario.appendChild(tr);
    }
}

// Mostrar el calendario al cargar la página
generarCalendario();

// Cambiar el mes y el año visibles
function cambiarMes(cantidad) {

    const nuevaFecha = new Date(
        anioVisible, mesVisible + cantidad, 1
    );

    const nuevoAnio = nuevaFecha.getFullYear();

    // Respetar los límites del selector de años
    if (nuevoAnio < anioActual - 5 ||
        nuevoAnio > anioActual + 5) {
        return;
    }

    mesVisible = nuevaFecha.getMonth();
    anioVisible = nuevoAnio;

    generarCalendario();
}

// Flecha del mes anterior
document.getElementById("mes-anterior")
    .addEventListener("click", () => {
        cambiarMes(-1);
    });

// Flecha del mes siguiente
document.getElementById("mes-siguiente")
    .addEventListener("click", () => {
        cambiarMes(1);
    });

// Cambiar el mes mediante el desplegable
selectorMes.addEventListener("change", () => {
    mesVisible = Number(selectorMes.value);
    generarCalendario();
});

// Cambiar el año mediante el desplegable
selectorAnio.addEventListener("change", () => {
    anioVisible = Number(selectorAnio.value);
    generarCalendario();
});

// Calcular la disponibilidad de una fecha
function obtenerEstadoDia(fecha) {

    const fechaTexto = formatearFecha(fecha);
    const hoy = formatearFecha(fechaActual);

    // Comprobar fechas pasadas, cierres y festivos
    if (fechaTexto < hoy ||
        diasCierre.includes(fecha.getDay()) ||
        festivos.includes(fechaTexto)) {

        return "no-disponible";
    }

    // Buscar las sesiones de ese día
    const sesionesDia = sesiones.filter(sesion =>
        sesion.fecha === fechaTexto
    );

    if (sesionesDia.length === 0) {
        return "no-disponible";
    }

    let plazasTotales = 0;
    let plazasOcupadas = 0;

    // Calcular el aforo y las reservas
    sesionesDia.forEach(sesion => {

        plazasTotales += sesion.aforo;

        const reservasSesion = reservas.filter(reserva =>
            reserva.id_sesion === sesion.id_sesion &&
            reserva.estado === "confirmada"
        );

        plazasOcupadas += reservasSesion.length;
    });

    // Determinar el estado del día
    if (plazasOcupadas >= plazasTotales) {
        return "completo";
    }

    if (plazasOcupadas > 0) {
        return "parcial";
    }

    return "disponible";
}
// Obtener las sesiones con plazas disponibles
function obtenerFranjasDisponibles(fecha) {

    return sesiones.filter(sesion => {

        const reservasSesion = reservas.filter(reserva =>
            reserva.id_sesion === sesion.id_sesion &&
            reserva.estado === "confirmada"
        );

        return sesion.fecha === fecha &&
            reservasSesion.length < sesion.aforo;
    });
}