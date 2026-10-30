# Auditoría del portafolio

Fecha: 2026-10-30. Base: `main`, commit `b6291c8`. Árbol limpio al inicio.

## Alcance y método

Fase 1 realizada en lectura: inventario completo de los 45 archivos versionados, lectura íntegra de HTML, CSS, JavaScript y ambas configuraciones Netlify, historial reciente, dimensiones y peso de las imágenes. Este documento es la primera escritura. La revisión visual y de navegador se completará en las fases de diseño y validación; no se atribuyen aquí métricas Lighthouse ni pruebas funcionales ejecutadas.

## Inventario real y diferencias respecto al brief

- Sitio en `public/`, no en la raíz: `index.html`, `styles.css`, `app.js`, dos PDF, 38 imágenes y una configuración Netlify duplicada. Aproximadamente 3.76 MB en public.
- No hay package.json, compilador, pruebas, README, DESIGN.md ni PRODUCT.md.
- Secciones: sobre-mi, experiencia, proyectos, habilidades, certificaciones, contacto y footer. Se conservarán los identificadores en ambos idiomas.
- Logo del header es `unnamed.png`, no texto. Hero dice FullStack Developer; el brief solicita Backend y tiene precedencia.
- Cuatro proyectos, no tres: Farmacia (11 imágenes), Barbería (12), Admisiones (9) y Remove Background (1). Se conservarán los cuatro y las 33 capturas.
- Solo Remove Background tiene demo y repositorio. No existen URLs de los otros proyectos ni URL de empresa. No se inventarán.
- Una experiencia: Cementos Progreso, Becario de IT, febrero a abril de 2026, soporte técnico. Tiene logo real en el repositorio, sin chips ni enlace. No se inferirá un stack de esa experiencia.
- Un certificado: Aprende SQL, Midudev (Miguel Ángel Durán), septiembre de 2026; imagen y URL de certificado existentes. El brief alerta de placeholders, pero el código no los marca. Se conserva literalmente la información y se solicita confirmar su autenticidad en el reporte, sin etiquetarla públicamente como falsa.
- CV español e inglés existentes. La selección actual modifica href únicamente al hacer clic.
- Habilidades: HTML, CSS, JavaScript, TailwindCSS, Bootstrap, Figma; C#, .NET, Node.js, Express.js, SQL, MySQL, SQLServer, PostgreSQL, Supabase; Apache, Docker, Netlify, NPM y PNPM.
- 105 iconos creados en cliente. Fondo visible desde 600px. Proximidad de 150px. Terminal agrega párrafos progresivamente, no caracteres; se conservará el significado y comportamiento accesible.
- Texto autobiográfico indica 18 años. Se conserva sin calcular edad nueva y se marca para confirmar vigencia.
- Footer conserva Inspired by midudev y URL https://midu.dev/.

## Dependencias y despliegue

Font Awesome 6.5.1, Devicon latest, Google Fonts (Poppins y JetBrains Mono) y emailjs-com@3 por CDN. EmailJS tiene public key, service ID y template ID incrustados en app.js. Migrarán a variables PUBLIC_ locales ignoradas por Git; `.env.example` documentará su uso sin valores. No se enviará correo real durante QA.

Netlify publica public sin build y reescribe todas las rutas a index.html con 200. Esto oculta rutas inexistentes y sería incorrecto para /en/. Se sustituirá por build Astro y publicación de dist. No hay dominio canónico declarado en el repositorio; se deberá confirmar el dominio real antes de publicar y evitar inventar uno.

## Hallazgos

1. Menú móvil es un div sin semántica de botón, sin aria-expanded, Escape, gestión de foco ni bloqueo de scroll.
2. Modales no usan dialog, no tienen nombres accesibles, foco contenido ni devolución de foco. Flechas sobre un certificado pueden recuperar imágenes del último proyecto. No hay swipe ni precarga.
3. Imágenes de proyectos con alt vacío, sin dimensiones ni lazy loading; recortes con alturas fijas. Tarjetas de 360px pueden truncar traducciones.
4. Casi todos los hover usan transition: all. Hay duración inválida `0.3` sin unidad, transiciones de dimensiones/posiciones/filtro, elevaciones de 5px y neón.
5. Cada mousemove consulta rectángulos de 105 iconos y escribe estilos. Listener global incluso en móvil; no respeta reduced motion.
6. Inicialización repetida de idioma y terminal al cargar. Traducción depende de selectores y posiciones. html lang no cambia, falta traducción de estados EmailJS, fechas inglesas contienen Abr y hay etiquetas no traducidas.
7. Tema se aplica al final del body; posible flash. No sigue cambios del sistema. localStorage sin manejo de excepciones ni valores inválidos. En este repositorio las claves son theme/language, no hay evidencia de claves distintas.
8. Formulario usa alert, carece de autocomplete, estados de envío, validación accesible, honeypot y límite de reenvío. Mensajes siempre españoles.
9. Documento oculto hasta window.load; un error JavaScript puede bloquear la lectura. No hay skip link, main semántico ni foco visible consistente. Algunas dianas son menores de 44px.
10. CSS duplicado por tema, variables secundary mal escritas, estilos sin uso, grids con estiramiento potencial y navegación de seis enlaces que puede exceder el ancho antes del breakpoint de 968px.
11. Falta description, canonical, hreflang, Open Graph, Twitter, sitemap y robots. HTML contiene cierre inválido `</>` en subtítulo de proyectos.
12. Texto: Sobre mi, Ingles, Baberia, Modulos, Facturacion, apiraciones, programacion, anelando, aun, dia y De que requieren correcciones ortográficas contextuales.

## Conservación y riesgos

Se guardará una copia completa del sitio en legacy antes de migrar. No se borrarán PDF, imágenes ni favicon. El inventario original se podrá contrastar por hash. Imágenes pasarán a src/assets para astro:assets; PDF y favicon seguirán disponibles públicamente. La copia legacy se conserva al cierre si el envío real EmailJS o cualquier paridad no se pueden verificar.

Riesgos pendientes: dominio canónico desconocido; confirmar experiencia, fecha del certificado y edad; credenciales y plantilla EmailJS necesitan verificación del propietario; proyectos sin enlaces deben seguir sin enlaces. No se inventan logos, datos, métricas o capturas.

## Plan de verificación

Astro check estricto, build estático, formato, detector Impeccable, navegación ES/EN, temas claro/oscuro/sistema, anchos 360/390/768/1024/1280/1536, teclado, accesibilidad automatizada y estructura accesible, reduced motion, lightbox incluyendo certificado, filtros, formulario con respuestas simuladas y configuración ausente, integridad de assets y Lighthouse móvil. Limitaciones y resultados reales se documentarán por separado.
