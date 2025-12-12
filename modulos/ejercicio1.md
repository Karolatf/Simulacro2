# Ejercicio 1: Sistema de atención de clientes

Este ejercicio organiza varias solicitudes realizadas por clientes. Cada solicitud incluye nombre, complejidad, tiempo estimado y nivel de prioridad. El objetivo es validar la información, identificar errores y decidir cuál solicitud debe atenderse primero.

## Funcionamiento general
1. El usuario registra una o varias solicitudes.
2. Cada solicitud se valida para asegurar que los datos tengan sentido.
3. Las solicitudes válidas se normalizan para trabajar con datos consistentes.
4. Se calcula un puntaje que determina cuál solicitud es la más urgente.
5. Se muestran las solicitudes correctas, las que tienen errores y el resultado final.

## Decisiones importantes
- Las validaciones evitan datos vacíos o valores que no sean números.
- Las solicitudes inválidas no bloquean el programa, solo se reportan.
- El puntaje final combina prioridad, tiempo y complejidad para decidir la solicitud más urgente.

Este ejercicio demuestra validación de datos, uso de promesas, manejo de arrays y lógica de priorización.
