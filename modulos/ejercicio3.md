# Ejercicio 3: Análisis de rendimiento

Este ejercicio evalúa las horas trabajadas por un grupo de empleados y genera un informe. Se validan los datos, se separan horas correctas e incorrectas y se calcula el estado general del grupo.

## Funcionamiento general
1. Se valida que la cantidad de empleados y las horas mínimas sean números mayores que cero.
2. Se revisan todas las horas ingresadas, aceptando solo valores entre 0 y 60.
3. Las horas válidas se analizan y las inválidas se reportan.
4. Se calcula el promedio general.
5. Se separan los empleados que cumplen y los que no cumplen con el estándar.
6. Se detectan horas atípicas.
7. Se genera un informe final con el estado general del grupo.

## Decisiones importantes
- Si la cantidad no coincide con los datos ingresados, el análisis se detiene.
- El sistema nunca se bloquea aunque existan errores.
- Los datos inválidos no afectan los cálculos principales.

Este ejercicio demuestra validación, uso de promesas, filtrado de datos y generación de un informe final.
