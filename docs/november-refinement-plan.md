# Refinamiento minimalista del portafolio

Petición del 20 de noviembre de 2026. Implementación en la rama de trabajo existente; se conservan datos, ES/EN, teclado 3D, galerías, EmailJS y documentación. No publicar ni enviar correo real.

Dirección elegida: continuidad del fondo con malla muy tenue, hero denso en iconos pequeños y un solo logo 3D de mayor escala que alterna tecnologías al girar. Es una decisión de implementación ante la libertad expresada por el usuario. Se descartan añadir más figuras simultáneas y reconstruir las composiciones de proyectos que ya aprobó.

- [x] Separar `About.astro` como sección `sobre-mi` entre hero y experiencia; mantener los tres párrafos. Simplificar jerarquía y firma. Experiencia en una columna: empresa, fecha, cargo y descripción, con línea y nodo sutiles. Retirar los cuatro subtítulos solicitados.
- [x] Extender `Mesh.astro` por hero, contenido y footer; mantener movimiento reducido. Restaurar 105 iconos de fondo, más juntos y respuesta local de escala/opacidad con lecturas agrupadas. Sustituir órbita por un solo logo 3D, con encuadre seguro, relevo de tecnologías y control local del cursor. Retirar módulos de órbita que ya no se usen.
- [x] Unificar acción de galería visible bajo las imágenes, tamaño16px y objetivo44px; filtros18px en la parte superior del teclado, con ajuste móvil sin recorte. Afinar formulario abierto y footer transparente del mismo tema.
- [x] Formatear, ejecutar check/build/unitarias, interacciones, movimiento y matriz responsive ES/EN; inspeccionar capturas1440/768/390 en claro y oscuro. Revisión independiente final y actualización de docs con evidencia real.

Verificación de especial interés: hash `sobre-mi` lleva a la nueva sección; retorno arriba apunta al hero; cambio de filtro no pierde anclas de teclas; el único logo cabe incluso girado en pantallas estrechas; la malla no tapa controles ni obliga a scroll horizontal; galerías accesibles mediante teclado; estados de formulario conservados.
