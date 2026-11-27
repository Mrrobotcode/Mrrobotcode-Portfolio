# Secuencia horizontal y relieve de habilidades

El usuario sustituye el remolino por iconos 3D individuales que pasan de izquierda a derecha, algo menores que el prisma anterior. El cursor cambia el sentido dentro de la escena. El orden de la biblioteca existente se mezcla al entrar. Se conserva el teclado aprobado: logos más nítidos y elevados, relieve al enfocar/pasar el cursor, pulsación corta y filtros algo mayores.

- [x] Sustituir componentes y render del remolino por una secuencia horizontal de cinco posiciones reutilizadas y una biblioteca mezclada por visita.
- [x] Mejorar biseles, curvas, materiales y sombras del relieve; animar relieve y pulsación con GSAP.
- [x] Aumentar filtros a 16px en escritorio y 15px en móvil; conservar filtros, nombres y teclado accesibles.
- [x] Verificar dirección, aleatoriedad, movimiento reducido, toque y responsive; formatear, revisar capturas y documentación.

Comprobación final: Astro check sin errores, warnings ni hints; build de dos rutas; cuatro pruebas unitarias; movimiento, aleatoriedad en dos visitas y ambos sentidos del cursor verificados; 21 teclas con cursor, teclado y toque; matriz de 24 variantes sin errores JS ni infracciones axe. Inspector de producción: 0 FAIL y 5 WARN con excepciones explícitas. Revisión independiente SHIP, sin hallazgos P1/P2 en estos dos refinamientos. No se publicó el sitio.
