// Ejercicio 2: Sistema de biblioteca
// Verifica si un usuario puede pedir un libro y actualiza el inventario.

export function verificarPrestamoBiblioteca(nombre, libro, historial, inventario, estado) {
  console.log("Procesando solicitud...");

  if (!nombre || nombre.trim() === "") {
    console.log("El nombre no puede estar vacío");
    return;
  }

  if (!libro || libro.trim() === "") {
    console.log("Debe ingresar el libro solicitado");
    return;
  }

  if (!Array.isArray(historial)) {
    console.log("El historial no es válido");
    return;
  }

  const estadoUser = (estado || "").toLowerCase();
  if (!["activo", "suspendido"].includes(estadoUser)) {
    console.log("Estado inválido. Debe ser: activo o suspendido");
    return;
  }

  if (estadoUser === "suspendido") {
    console.log(`El usuario "${nombre}" está suspendido`);
    return;
  }

  if (historial.includes(libro)) {
    console.log(`El usuario ya leyó el libro "${libro}"`);
    return;
  }

  if (!inventario.hasOwnProperty(libro)) {
    console.log(`El libro "${libro}" no existe en el inventario`);
    return;
  }

  const copias = inventario[libro];
  if (isNaN(copias) || copias <= 0) {
    console.log(`No hay copias disponibles de "${libro}"`);
    return;
  }

  inventario[libro] = copias - 1;

  console.log("Préstamo aprobado");
  console.log(`Libro entregado: ${libro}`);
  console.log(`Copias restantes: ${inventario[libro]}`);
}




