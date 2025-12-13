import promptSync from "prompt-sync";
const prompt = promptSync();

//Funciones importadas
import { procesarSolicitudes } from "./modulos/ejercicio1.js";
import {verificarPrestamoBiblioteca} from "./modulos/ejercicio2.js";
import { analizarRendimiento } from "./modulos/ejercicio3.js";

//Menu para que el usuario elija el ejercicio
function mostrarMenu() {
  console.log(" MENÚ PRINCIPAL\n");
  console.log("1. Sistema de atención de clientes");
  console.log("2. Sistema de biblioteca");
  console.log("3. Análisis de rendimiento");
  console.log("4. Salir");
  return prompt("Seleccione una opción: ");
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

//Ejercicio 2:
function ejecutarEjercicio2() {
  console.clear();
  console.log("Sistema de biblioteca");

  const nombreUsuario = prompt("Ingrese su nombre de usuario:");
  const libroSolicitado = prompt("Ingrese el título del libro que desea pedir:");

  const historialLectura = prompt(
    "Ingrese los títulos de los libros que ha leído (separados por comas):"
  )
    .split(",")
    .map(libro => libro.trim());

  const estadoUsuario = prompt("Ingrese el estado de su usuario (activo/suspendido):");

  console.log("Ingrese el inventario o escriba 'fin' para terminar:");

  let inventario = {};

  while (true) {
    const titulo = prompt("Título del libro:");
    if (titulo.toLowerCase() === "fin") break;

    const cantidad = Number(prompt("Cantidad de copias disponibles:"));

    if (isNaN(cantidad) || cantidad < 0) {
      console.log("Cantidad inválida");
      continue;
    }

    inventario[titulo] = cantidad;
  }

  verificarPrestamoBiblioteca(
    nombreUsuario,
    libroSolicitado,
    historialLectura,
    inventario,
    estadoUsuario
  );

  console.log("Fin del ejercicio 2");
  prompt("Presione ENTER para volver al menú...");
}

ejecutarEjercicio2();

//Ejercicio 3:
function ejecutarEjercicio3() {
  console.clear();
  console.log("ANÁLISIS DE RENDIMIENTO\n");

  const cantidad = prompt("¿Cuántos empleados desea evaluar?: ");
  const horasMinimas = prompt("Horas mínimas productivas: ");

 let horas = [];
  console.log("\nIngrese las horas trabajadas:");
  for (let i = 0; i < Number(cantidad); i++) {
    const h = prompt(`Empleado ${i + 1}: `);
    horas.push(h);
  }

  analizarRendimiento(cantidad, horas, horasMinimas);

  console.log("\nFin del ejercicio 3.");
  prompt("Presione ENTER para volver al menú...");
}

