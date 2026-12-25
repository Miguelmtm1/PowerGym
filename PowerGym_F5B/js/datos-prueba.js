/**
 * PowerGym - Datos de prueba
 * Simulación de actividades, sesiones y reservas.
 * @author Miguel Ángel Tortosa Mira
 */

// Actividades del gimnasio
const actividades = [
    {
        id_actividad: 1,
        nombre: "Spinning",
        descripcion: "Entrenamiento cardiovascular en bicicleta"
    }
];

// Usuarios de prueba
const usuarios = [
    { id_usuario: 1, nombre: "Usuario 1", rol: "socio" },
    { id_usuario: 2, nombre: "Usuario 2", rol: "socio" },
    { id_usuario: 3, nombre: "Usuario 3", rol: "socio" }
];

// Franjas horarias
const franjasHorarias = [
    { hora_inicio: "10:00", hora_fin: "11:00" },
    { hora_inicio: "18:00", hora_fin: "19:00" },
    { hora_inicio: "19:00", hora_fin: "20:00" }
];

// Días de cierre semanal (domingo)
const diasCierre = [0];

// Festivos de prueba
const festivos = [
    "2027-01-01",
    "2027-01-06"
];

// Sesiones y reservas de prueba
const sesiones = [];
const reservas = [];

// Convertir una fecha al formato AAAA-MM-DD
function formatearFecha(fecha) {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

// Generar sesiones y reservas para los próximos 90 días
function generarDatosPrueba() {
    const hoy = new Date();
    let idSesion = 1;
    let idReserva = 1;

    for (let i = 0; i < 90; i++) {
        const fecha = new Date(hoy);
        fecha.setDate(hoy.getDate() + i);

        const fechaTexto = formatearFecha(fecha);

        // No generar sesiones en días de cierre o festivos
        if (diasCierre.includes(fecha.getDay()) ||
            festivos.includes(fechaTexto)) {
            continue;
        }

        // Crear una sesión por cada franja horaria
        franjasHorarias.forEach((franja, indice) => {
            const sesion = {
                id_sesion: idSesion++,
                id_actividad: 1,
                fecha: fechaTexto,
                hora_inicio: franja.hora_inicio,
                hora_fin: franja.hora_fin,
                aforo: 3
            };

            sesiones.push(sesion);

            // Simular días completos o parcialmente ocupados
            let plazasOcupadas = 0;

            if (i % 5 === 0) {
                plazasOcupadas = 3;
            } else if (i % 3 === 0 && indice === 0) {
                plazasOcupadas = 3;
            }

            // Crear las reservas correspondientes
            for (let j = 0; j < plazasOcupadas; j++) {
                reservas.push({
                    id_reserva: idReserva++,
                    id_usuario: usuarios[j].id_usuario,
                    id_sesion: sesion.id_sesion,
                    estado: "confirmada"
                });
            }
        });
    }
}

// Ejecutar la generación de datos
generarDatosPrueba();