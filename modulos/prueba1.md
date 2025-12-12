# Pruebas realizadas para el ejercicio 1

Estas pruebas permitieron confirmar que el algoritmo funciona correctamente en diferentes situaciones.

## Prueba 1: Solicitudes completas y válidas
Datos ingresados:
- Dos solicitudes con valores correctos

Resultado:
- Ambas pasan la validación
- Se calcula el puntaje de cada una
- El sistema identifica la solicitud con mayor prioridad según el cálculo

## Prueba 2: Valores vacíos o incorrectos
Datos ingresados:
- Una solicitud sin nombre
- Otra con tiempo no numérico

Resultado:
- Ambas se detectan como inválidas
- Se muestran los errores correspondientes
- El programa continúa sin bloquearse

## Prueba 3: Mezcla de válidas e inválidas
Datos ingresados:
- Tres solicitudes mezcladas

Resultado:
- Las válidas se procesan y se priorizan
- Las inválidas se reportan de forma clara
- El sistema entrega un resultado final coherente

Estas pruebas confirman que el algoritmo maneja correctamente diferentes tipos de entrada.
