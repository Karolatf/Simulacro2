import promptSync from "prompt-sync";
const prompt = promptSync();

//Funciones importadas
import { procesarSolicitudes } from "./modulos/ejercicio1.js";

//Menu para que el usuario elija el ejercicio
function mostrarMenu() {
  console.log(" MENÚ PRINCIPAL\n");
  console.log("1. Sistema de atención de clientes");
  console.log("2. Sistema de biblioteca");
  console.log("3. Análisis de rendimiento");
  console.log("4. Salir");
  return prompt("Seleccione una opción: ");
}

//Ejercicio 1: 
function ejecutarEjercicio1() {
  console.clear();
  console.log("\nSISTEMA DE ATENCIÓN DE CLIENTES\n");

  let solicitudes = [];
  let continuar = true;

  while (continuar) {
    console.log("Registrar nueva solicitud:\n");

    const nombre = prompt("Nombre del cliente: ");
    const complejidad = prompt("Complejidad (número > 0): ");
    const tiempo = prompt("Tiempo estimado en minutos (> 0): ");
    const prioridad = prompt("Prioridad (alta/media/baja): ");

    solicitudes.push({ nombre, complejidad, tiempo, prioridad });

    const respuesta = prompt("¿Desea registrar otra? (si/no): ").toLowerCase();
    if (respuesta !== "si") continuar = false;
    console.log();
  }

  procesarSolicitudes(solicitudes);

  console.log("\nFin del ejercicio 1.");
  prompt("Presione ENTER para volver al menú...");
}


//  EJECUCIÓN DEL MENÚ: 
let salir = false;

while (!salir) {
  console.clear();
  const opcion = mostrarMenu();

  switch (opcion) {
    case "1":
      ejecutarEjercicio1();
      break;
    case "2":
      ejecutarEjercicio2();
      break;
    case "3":
      ejecutarEjercicio3();
      break;
    case "4":
      salir = true;
      console.log("\nPrograma finalizado.");
      break;
    default:
      console.log("\nOpción no válida.");
      prompt("Presione ENTER para continuar...");
  }
}