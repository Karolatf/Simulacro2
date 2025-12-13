//Ejercicio 3: Analisis de rendimiento
//Evalua si los empleados cumplen horas minimas de trabajo

export function analizarRendimiento(total, horas, minimo){
    console.log("Validando datos");
    
    const t = Number(total);
    const hMin = Number(minimo);
    
    if (isNaN(t) || t <= 0) {
    console.log("La cantidad de empleados debe ser un número positivo.");
    return;
  }
    if (isNaN(hMin) || hMin < 0) {
    console.log("Las horas minimas deben ser un numero positivo");
    return;
  }
  if (!Array.isArray(horas) || horas.length !== t) {
    console.log("La cantidad de horas no coinciden");
    return;
  }

// Convertimos horas a números válidos
  const horasNum = horas.map(n => Number(n));
  if (horasNum.some(h => isNaN(h) || h < 0 || h > 60)) {
    console.log("Las horas deben estar entre 0 y 60.");
    return;
  }
   console.log("\nHoras registradas:");
  horasNum.forEach((h, i) => console.log(`Empleado ${i + 1}: ${h} horas`));

  
  // Cálculos generales
  const promedio = horasNum.reduce((a, b) => a + b, 0) / t;
  const cumplen = horasNum.filter(h => h >= hMin).length;
  const noCumplen = t - cumplen;

  let estado = "no productivo";
  if (cumplen === t) estado = "productivo";
  else if (cumplen > 0) estado = "parcial";

  // Resumen
  console.log("\nRESULTADO:");
  console.log(`Promedio de horas: ${promedio} horas`);
  console.log(`Cumplen el estándar: ${cumplen}`);
  console.log(`No cumplen: ${noCumplen}`);
  console.log(`Estado general del grupo: ${estado}`);
}
