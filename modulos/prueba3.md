# Pruebas realizadas para el ejercicio 3

Estas pruebas se realizaron para confirmar que el análisis funciona correctamente con diferentes entradas.

## Prueba 1: Datos válidos
Datos:
- Cantidad: 3
- Horas: 40, 45, 50

Resultado:
- Ninguna hora inválida
- Se calcula el promedio
- Se generan las clasificaciones
- Se muestra el estado general del grupo

## Prueba 2: Horas fuera de rango
Datos:
- Horas: 5, 70, -1

Resultado:
- Los valores 70 y -1 se marcan como inválidos
- El análisis continúa con los valores correctos
- El sistema no se bloquea

## Prueba 3: Cantidad no coincide
Datos:
- Cantidad anunciada: 4
- Horas ingresadas: solo 2 valores

Resultado:
- El sistema detiene el análisis
- Se muestra un mensaje claro indicando la inconsistencia

Estas pruebas confirman que el algoritmo responde correctamente en distintos escenarios.
