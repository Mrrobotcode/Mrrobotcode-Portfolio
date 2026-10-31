# Plan de rediseño y migración

> Ejecución: superpowers:executing-plans, en esta sesión. El brief autoriza continuar sin aprobación adicional.

**Objetivo:** migrar el portafolio completo a Astro estático preservando contenido y funciones, con identidad editorial técnica.
**Arquitectura:** dos rutas consumen un único Portfolio.astro con prop `lang: 'es' | 'en'`. Diccionarios de UI tipados y cuatro colecciones Zod bilingües. Astro genera HTML, imágenes e iconos; scripts separados gestionan interacciones.
**Stack:** Astro estable de npm, Tailwind con @tailwindcss/vite, TypeScript strict, astro-icon, Fontsource, EmailJS browser.
**Especificación:** docs/redesign-brief.md. Evidencia: docs/project-audit.md.

## Dirección e Impeccable shape

Modo Experience. El visitante reconoce a José, examina trabajo real y puede descargar el CV o contactar. El nombre Mrrobotcode y su autobiografía en PowerShell constituyen la identidad central; las capturas son la evidencia. No se añaden estadísticas, clientes ni promesas.

En esta página, la autobiografía de José en PowerShell se convierte en el contrapunto técnico de una presentación tipográfica editorial. La interacción principal de exploración son las galerías reales; fondo y terminal aportan movimiento secundario sin bloquear lectura.

Inventario propio: José Mercedes, alias Mrrobotcode, República Dominicana, PowerShell, CV ES/EN, farmacia C#/.NET, barbería Express/MySQL, admisiones Supabase, Remove Background, Cementos Progreso, Aprende SQL, foto personal.

Argumento y evidencia: Hero presenta persona y rol con foto/CV; experiencia explica trabajo de soporte; proyectos enseñan cuatro productos mediante 33 capturas; habilidades ordenan tecnologías que ya figuran; certificado aporta imagen y enlace existente; contacto permite escribir; footer reúne vías de acceso.

Alternativas: póster fijado requiere escenas de scroll contrarias a la serenidad del brief; hoja de contactos sirve para explorar capturas pero no se adopta su densidad extrema; página como objeto tiende a recrear un terminal completo que competiría con el contenido. Se toma la disciplina de archivo de la hoja de contactos, subordinada a la estructura explícita del brief. No se inventan imágenes ni se generan mockups que sustituyan assets reales. Construcción directa en código para este encargo, sin guardar una preferencia global del usuario.

## Tokens y tipografía

Se mantienen exactamente los colores del brief: oscuro bg #050505, surface #0a0a0a, surface-2 #111111, border #27272a, text #e4e4e7, muted #a1a1aa, accent #ffffff; claro bg #ffffff, surface #f5f5f5, surface-2 #ececec, border #e0e0e0, text #1a1a1a, muted #5f5f5f, accent #000000. Status #10b981 solo como punto de disponibilidad, texto de la insignia usa foreground para AA.

Poppins 400/500/600, Instrument Serif italic 400 para una palabra del título, JetBrains Mono 400. Instrument Serif aporta un gesto humano sin desplazar el nombre ni competir con Poppins. Fuentes latinas autohospedadas. H1 fluido de 44 a 76px, h2 de 30 a 44px, lectura 16px/1.7, metadatos 12 a 14px. Ancho de página 1200px; texto hasta 65ch; márgenes simétricos 24px móviles, 40px tablet, 48px escritorio.

Dials finales: VARIANCE 5, MOTION 5, DENSITY 3. Radios 16/24px para superficies, 12px controles y pill para chips. Easing cubic-bezier(0.16,1,0.3,1), 150 a 300ms, solo opacity/transform, elevación máxima 4px. Excepciones expresamente pedidas frente a house rules: Poppins, tres voces tipográficas, cursiva, metadatos mono, badge, etiqueta Backend, línea temporal, header con blur y grids de proyectos/habilidades.

## Composición e interacciones

Header con seis enlaces a partir de 1280px; por debajo, dialog móvil de pantalla completa con selectores internos. Hero dos columnas equilibradas en desktop; una columna centrada en móvil. Fondo 105 iconos SVG en build desde 600px, rects cacheados relativos al documento, RAF y recálculo resize. Terminal reserva espacio y ofrece texto completo a lectores de pantalla.

Experiencia en ol y línea vertical; sin inventar tags o enlace ausentes. Proyectos 1/2/3 columnas a 0/640/1280px, imágenes 16:10 y altura natural. Lightbox único dialog de hasta 1100px/90vw y 80vh, teclado, swipe, precarga, cierre y foco restaurado. Habilidades con filtro vertical desde 768px, cuadrícula de columnas acotadas alineada al inicio. Certificado max 350px centrado. Contacto dos columnas desde 1024px con formulario etiquetado. Footer tres columnas.

## Restricciones globales

Ningún dato o URL inventado; ningún asset eliminado. Rutas sin redirección automática por idioma. Claves localStorage normalizadas con migración desde theme/language. Copia visible sin guiones largos. Dominio confirmado https://mrrobotcode.dev. No publicación remota en este encargo de repositorio.

## Fases y archivos

- [x] Fase 1: auditoría completa y commit docs/project-audit.md.
- [x] Fase 2: PRODUCT.md, copia del brief, este plan, dirección y baseline visual; commit.
- [x] Fase 3: copiar public a legacy, mover código vanilla archivado y assets a src/assets; package.json, astro.config.mjs, tsconfig.json, prettier, .env.example, src/content.config.ts, src/content/_, src/i18n/_, src/styles/global.css, src/layouts/Base.astro y rutas mínimas. Ejecutar check/build antes del commit.
- [x] Fase 4: Header/ThemeToggle/LangToggle/MobileMenu, Hero/TerminalWindow/TechIconField, ExperienceItem, ProjectCard/Lightbox, SkillsFilter, CertificateCard, ContactForm, Footer y composición Portfolio. Validar cada sección en idiomas y temas antes de avanzar; commit único de fase.
- [x] Fase 5: critique, audit y polish, detect, pruebas funcionales, accesibilidad, Lighthouse y seis anchos en ambos temas. Guardar resultados docs/qa; commit.
- [x] Fase 6: document, DESIGN.md y sidecar, README, docs/redesign-report.md, confirmación integridad assets y estado Git; commit.

## Review focus y pruebas

1. localStorage bloqueado o inválido: conservar tema funcional y navegación, sin excepción que bloquee scripts (test de navegador).
2. Cambio de tamaño con menú abierto: cerrar dialog al llegar a desktop, desbloquear scroll y foco correcto (test de navegador).
3. Galerías de 1/9/11/12 imágenes y certificado: contador, flechas, Escape, swipe y retorno al disparador (test de navegador).
4. Formulario inválido, respuesta lenta, fallo y reintento: no duplicar envíos, labels/errores conectados, aria-live y espera de 30s entre intentos (prueba con transporte simulado, sin envío real).
5. Reduced motion y JS ausente: contenido y CV legibles, terminal completa, ninguna reacción de fondo (test de navegador y HTML).

Puertas: npm run check, npm run build, npm run format:check, detector sin hallazgos pendientes, QA 360/390/768/1024/1280/1536px en ES/EN claro/oscuro, teclado, árbol accesible, Lighthouse móvil 90/95/95/95. No se declarará resultado no medido.

## Fuentes técnicas consultadas

- https://docs.astro.build/en/guides/styling/ (Tailwind 4 con plugin Vite oficial).
- https://docs.astro.build/en/guides/content-collections/ (colecciones y schemas).
- https://docs.astro.build/en/guides/internationalization/ (defaultLocale y prefixDefaultLocale).
- https://www.astroicon.dev/guides/customization/ (Iconify local).
- https://www.emailjs.com/docs/sdk/send/ (API browser).
- https://blog.fsck.com/ (principios editoriales; sin copiar contenido). La otra referencia no respondió al lector web; se usará la descripción explícita del brief y se intentará inspección visual.

Actualización posterior del usuario: certificado a la izquierda y horizontal, proyectos en dos columnas amplias, ficha de experiencia con logo legible, navegación con selección tonal y terminal con capítulos. La revisión independiente falló por límite de uso; se completó revisión del autor con evidencia automatizada y visual.
