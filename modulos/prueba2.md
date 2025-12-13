# Pruebas realizadas para el ejercicio 2

Estas pruebas permiten confirmar que el sistema de biblioteca responde correctamente ante distintos casos.

## Prueba 1: Usuario activo, libro disponible
Datos:
- Usuario activo
- Libro existente con copias
- Historial válido

Resultado:
- El préstamo es aprobado
- Se muestra la cantidad antes y después del préstamo

## Prueba 2: Usuario suspendido
Datos:
- Estado: suspendido

Resultado:
- El préstamo es rechazado por el estado del usuario

## Prueba 3: Libro ya leído
Datos:
- El libro solicitado aparece en el historial

Resultado:
- El préstamo se rechaza indicando que el usuario ya leyó ese libro

## Prueba 4: Inventario inválido o libro inexistente
Datos:
- Libro solicitado no existe en el inventario

Resultado:
- El sistema informa que el libro no está disponible

Estas pruebas muestran que el algoritmo responde correctamente según cada regla establecida.
