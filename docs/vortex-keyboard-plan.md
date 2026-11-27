# Remolino y teclado de tecnologías

Petición del 31 de octubre de 2026: sustituir el prisma por un remolino denso de tecnologías Three.js, adaptar habilidades al teclado 3D del vídeo local y corregir el selector de tema móvil. El usuario ha pedido ejecutarlo y revisar el resultado después.

La identidad editorial y las demás secciones aprobadas se conservan. La escena del hero tendrá logos volumétricos de lenguajes, frameworks, herramientas e IDEs, con giro propio y respuesta de inclinación local al cursor. El teclado de habilidades tendrá teclas físicas coloreadas, logos reales y controles DOM accesibles; los filtros reorganizan sólo las tecnologías existentes. Sin nuevas afirmaciones sobre conocimientos. Reduced motion, fallback, pausa fuera de pantalla y DPR limitado.

Se reutilizan Three.js y GSAP instalados. Se prefiere geometría SVG compartida a múltiples renderers y a imágenes de logos remotos. El vídeo orienta volumen, disposición y presión de las teclas; no se copia contenido ni marca del portafolio filmado.

- [x] Reproducir y corregir el anclaje del menú de tema; comprobar idioma y pantallas bajas.
- [x] Crear utilidad compartida de geometría de logos y escena de remolino; retirar prisma y archivos sustituidos.
- [x] Crear teclado Three.js con botones DOM proyectados, estados de foco/toque y reorganización GSAP por filtro.
- [x] Verificar movimiento reducido, fallback, interacción local, filtros, temas, idiomas y responsive.
- [x] Formatear código, compilar, revisar capturas y actualizar documentación vigente.

Verificación: Astro check sin errores, warnings ni hints; compilación de dos rutas; cuatro pruebas unitarias; matriz general de 24 variantes sin infracciones axe ni errores JS; 24 variantes del selector de tema móvil más desktop e idioma; interacción sobre las 21 teclas con cursor, teclado y toque. Inspector de producción: 0 FAIL y 6 WARN con excepciones explícitas. Revisión independiente: ship, sin hallazgos P1/P2 en las tres zonas. No se enviaron correos ni se publicó el sitio.
