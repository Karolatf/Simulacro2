// Ejercicio 1: Sistema de atención de clientes
// Esta función valida y organiza las solicitudes para decidir cuál debe atenderse primero.

export function procesarSolicitudes(solicitudes) {
  let validas = [];
  let errores = [];

  solicitudes.forEach((s, i) => {
    let e = [];

    // Validaciones básicas
    if (!s.nombre || s.nombre.trim() === "") e.push("El nombre no puede estar vacío");
    if (isNaN(s.complejidad) || s.complejidad <= 0) e.push("La complejidad debe ser un número > 0");
    if (isNaN(s.tiempo) || s.tiempo <= 0) e.push("El tiempo debe ser un número > 0");

    // Normalizamos prioridad
    const p = (s.prioridad || "").toLowerCase();
    if (!["alta", "media", "baja"].includes(p)) {
      e.push("La prioridad debe ser: alta, media o baja");
    } else {
      s.prioridad = p;
    }

    // Guardamos según el resultado
    if (e.length > 0) {
      errores.push({ solicitud: i + 1, errores: e });
    } else {
      validas.push(s);
    }
  });

  // Mostrar errores
  if (errores.length > 0) {
    console.log("\nSOLICITUDES CON ERRORES:");
    errores.forEach(err => {
      console.log(`\nSolicitud ${err.solicitud}:`);
      err.errores.forEach(msg => console.log(" - " + msg));
    });
  }

  // Si no hay válidas, terminamos
  if (validas.length === 0) {
    console.log("\nNo hay solicitudes válidas para procesar.");
    return;
  }

  // Convertimos prioridad en valor numérico
  const pesoPrioridad = { baja: 1, media: 2, alta: 3 };

  // Calculamos score para decidir prioridad real
  validas = validas.map(s => ({
    ...s,
    score: (pesoPrioridad[s.prioridad] * 100) - Number(s.tiempo) + Number(s.complejidad),
  }));

  // Ordenamos por score (primero el más alto)
  validas.sort((a, b) => b.score - a.score);

  // Resultado final
  console.log("\nSOLICITUDES VÁLIDAS:");
  validas.forEach((s, i) => {
    console.log(
      `\n${i + 1}. ${s.nombre} | prioridad: ${s.prioridad} | score: ${s.score}`
    );
  });

  console.log("\n La solicitud que debe atenderse primero es:", validas[0].nombre);
}

