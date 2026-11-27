# Reporte de rediseño

Revisión posterior solicitada el 31 de octubre de 2026: legacy, terminal, disponibilidad y assets sin uso eliminados; biografía abierta con robot GSAP, iconos aleatorios, malla de scroll, cards integradas y superficies oscuras diferenciadas. Tipografía del hero y cargo reducida, logo sin punto y footer con Explorar en dos columnas. Las métricas de abajo corresponden a la migración anterior; los resultados actuales se generan en test-results/. Esta documentación se conserva por decisión explícita del usuario.

## Resultado

Migración local a Astro 7.4.4, Tailwind 4 vía plugin oficial de Vite y TypeScript estricto. Rutas estáticas ES/EN, fuentes autohospedadas, iconos SVG locales de Iconify y colecciones Zod. Canonical confirmado por el usuario: https://mrrobotcode.dev. Rama redesign/astro-tailwind. No se ha publicado ni enviado correo real.

## Cambios por sección

- Header: wordmark con guiño de código, seis enlaces con estado activo, controles de tema/idioma; breakpoint de 1280px. Dialog móvil con foco contenido, Escape y scroll bloqueado; selectores exclusivamente dentro del menú móvil.
- Hero: jerarquía tipográfica editorial, foto original, ubicación, disponibilidad, redes y CV por idioma. Fondo de 105 iconos generado en build, RAF y coordenadas cacheadas. Terminal PowerShell con revelado progresivo y capítulos Quién soy/Mi camino/Lo que busco, más Leer todo; texto completo para lector de pantalla y sin JavaScript.
- Experiencia: timeline semántica y ficha con fecha, empresa, cargo y descripción; logo original contenido sobre base blanca, con escala y espacio adecuados en ambos temas. Sin URL ni tecnologías inventadas.
- Proyectos: se conservaron cuatro proyectos, incluido Admisiones, y 33 capturas. Segunda revisión a pedido del usuario: dos columnas amplias, bandejas neutras con capturas completas, información debajo y controles de ampliación. Dialog con flechas, contador, swipe, precarga y devolución del foco. No se añadieron URLs inexistentes.
- Habilidades: 21 tecnologías originales, filtros y cuadrícula acotada alineada al inicio. Tres columnas de 96px en móviles compatibles; sin estirar los ítems al filtrar.
- Certificaciones: imagen y URL originales. El pedido posterior del usuario reemplaza la regla inicial de centrado: ficha horizontal a la izquierda, imagen protagonista y acción externa visible; apilada en móvil. Reutiliza lightbox.
- Contacto: dos columnas, correo directo, labels visibles, validación accesible, estados anunciados, envío perezoso de EmailJS, honeypot y límite de 30s. Variables PUBLIC_ en .env local ignorado y ejemplo documentado.
- Footer: columnas de redes y secciones, año y crédito Inspired by midudev preservado.

## Diseño y referencias

Se inspeccionaron en Chrome blog.fsck.com, nico-gomez-dev.netlify.app y brittanychiang.com. De fsck se toma la jerarquía tipográfica editorial; de Nico, experiencia legible y protagonismo de proyectos. Sin copiar identidad, textos ni imágenes. La carga de Brittany no produjo una captura visual útil en esa inspección, por lo que no se afirma una comparación visual completa con ella.

Poppins se conserva por decisión explícita. Instrument Serif italic aporta un gesto humano al nombre sin competir con la fuente principal; JetBrains Mono conserva la voz de la terminal y las fechas. Paleta neutra exactamente igual al brief; status #10b981 exclusivamente en el punto de disponibilidad. Dials VARIANCE 5, MOTION 5, DENSITY 3. La segunda revisión amplía las cards a dos columnas y alinea el certificado a la izquierda por instrucción posterior.

Design-taste propuso contact-sheet, seed 2137644737. Impeccable registró seed:2a35489734cb8a9d. El brief prevalece frente a composiciones aleatorias incompatibles. No se añadieron escenas de scroll, footage ni imágenes genéricas. Excepciones intencionales a house rules: tres voces tipográficas, cursiva del nombre, metadatos mono, etiqueta Backend, insignia, timeline, header con blur y filtros horizontales móviles.

## Copy

Correcciones conservando significado: Sobre mi a Sobre mí; Baberia a Barbería; Modulos a Módulos; Facturacion a Facturación; apiraciones a aspiraciones; programacion a programación; anelando a anhelando; aun a aún en contexto; dia a día; De que a De qué; Ingles a inglés en etiquetas nuevas. Abril se traduce como Apr en inglés. TailwindCSS/SQLServer se normalizan a Tailwind CSS/SQL Server. FullStack Developer pasa a Backend por el brief. No se actualiza automáticamente la edad ni se modifican fechas o empresas. Interfaz, metadatos y estados se traducen por ruta.

## Deuda resuelta

Sin CDN de fuentes, iconos ni EmailJS. Sin transition: all, listeners duplicados o consultas de rects en cada movimiento. Tema antes del primer render, seguimiento del sistema y manejo de almacenamiento bloqueado. Idioma basado en rutas sin redirección automática. Imágenes WebP, dimensiones y lazy loading. Main semántico, skip link, dialog nativo y foco visible. Netlify genera dist y ya no utiliza la reescritura SPA. Se conserva legacy/public completo por prudencia hasta validar envío real.

## Verificación

| Comprobación        | Resultado                                                                 |
| ------------------- | ------------------------------------------------------------------------- |
| Astro check         | 0 errores, 0 warnings, 0 hints                                            |
| Build estático      | / y /en/, imágenes optimizadas y sitemap                                  |
| Prettier            | sin diferencias tras corrección del formato de pruebas                    |
| Pruebas unitarias   | 4/4: tema, índices de galería, validación y cooldown                      |
| Navegador Chrome    | 24 variantes: 360, 390, 768, 1024, 1280 y 1536px por ES/EN y claro/oscuro |
| Axe WCAG A/AA       | 0 infracciones en las 24 variantes                                        |
| JavaScript          | 0 errores en la matriz                                                    |
| Lighthouse móvil ES | rendimiento 100, accesibilidad 100, buenas prácticas 100, SEO 100         |
| Lighthouse móvil EN | rendimiento 100, accesibilidad 100, buenas prácticas 100, SEO 100         |
| CLS Lighthouse      | ES 0.0304; EN 0.0060                                                      |

Lighthouse es una medición local sintética de producción con Chrome headless, no una garantía de campo. Raw reports y capturas están disponibles localmente en docs/qa. La primera medición 98/96/100/100 detectó contraste de un metadato y nombres accesibles incompletos; ambos se corrigieron y se repitió la medición.

Las pruebas de navegador verifican teclado, foco/Escape/resize del menú, cambio del sistema, filtros 21/9/6, cinco galerías, vuelta de foco, swipe sintetizado, validación, envío EmailJS simulado exitoso, navegación ES/EN con hash, localStorage bloqueado, reduced motion y lectura/CV sin JS. Se inspeccionó el árbol accesible. No equivalen a una sesión manual con NVDA o lector físico ni a pruebas en un teléfono real.

Impeccable detect src/: sin hallazgos en el motor de regex; este alcance no es una auditoría de render. Detector sobre la página compilada: una advertencia intencional por Instrument Serif italic, requerida por el usuario y documentada con ignore estrecho en Hero. Se corrigieron imagen inicial de lightbox, contraste y líneas viudas señaladas durante el proceso. Sin hallazgos funcionales pendientes de ese detector.

El inspector de design-taste también señala convenciones que el brief pide explícitamente: metadatos pequeños, texto de terminal de 13px, mezcla serif, timeline, titular de contacto de tres líneas y movimiento discreto; se mantienen como decisiones del encargo. Su métrica de movimiento no sustituye la prueba de interacción del fondo y los revelados. No se declara un resultado de cero FAIL de ese inspector.

## Revisión y límites

Las evaluaciones independientes de Impeccable se intentaron con dos subagentes, pero ambas fallaron por el límite de uso del servicio. Revisión final realizada en esta sesión, sin atribuir un visto bueno independiente. Critique/audit/polish se apoyan en capturas válidas, axe, inspector, detector, teclado y pruebas automatizadas. Las primeras capturas full-page no activaron lazy loading; fueron descartadas y regeneradas recorriendo la página y esperando decode.

## Pendiente del usuario

- Confirmar experiencia Cementos Progreso, cargo, fechas y logo; el código aporta estos datos, pero el brief alerta de placeholders sin identificarlos individualmente. Se conservaron y marcaron needsConfirmation en datos.
- Confirmar Aprende SQL, emisor, fecha y autenticidad del certificado. Imagen y enlace ya existen y se conservan; no se creó un certificado nuevo.
- Confirmar vigencia del texto autobiográfico de 18 años.
- Verificar claves públicas, servicio, plantilla EmailJS y dominio permitido. Se recuperaron los valores existentes a .env local; deben configurarse en Netlify antes de publicar. El envío real queda pendiente.
- Aportar URLs de demo/repositorio de Farmacia, Barbería y Admisiones si existen. Hoy no están en el código.
- Confirmar que las 33 capturas son las definitivas; no faltaban archivos en el inventario, no se inventaron capturas.
- Confirmar logo y certificado reales si los actuales fueran placeholders. No se puede concluir falsedad a partir del código.

Se mantiene legacy por el envío real pendiente y para conservar la referencia original. La rama queda local para revisión; no se fusionó ni publicó.
