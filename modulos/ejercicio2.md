# Ejercicio 2: Sistema de biblioteca

Este ejercicio evalúa si un usuario puede solicitar el préstamo de un libro. Para esto, se revisan sus datos, su historial de lectura y el inventario disponible.

## Funcionamiento general
1. Se valida que el nombre del usuario y del libro no estén vacíos.
2. Se revisa que el historial contenga libros válidos.
3. Se valida que el inventario exista y tenga cantidades numéricas.
4. Se comprueba si el usuario está activo o suspendido.
5. Se verifica si ya leyó el libro solicitado.
6. Se revisa si el libro existe y si hay copias disponibles.
7. Se muestra una respuesta final indicando si el préstamo es aprobado o rechazado.

## Decisiones importantes
- El usuario no puede solicitar un libro si está suspendido.
- Si el libro no existe o no tiene copias disponibles, el préstamo se rechaza.
- Si todo está en orden, se aprueba la solicitud y se muestra la cantidad actualizada.

Este ejercicio demuestra validación de objetos, manejo de arrays y toma de decisiones según varias reglas.
