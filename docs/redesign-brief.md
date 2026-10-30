# design.md: brief de rediseño y migración del portafolio de Mrrobotcode

## 0. Reglas de ejecución

1. **La Fase 1 es solo lectura.** No edites nada hasta terminar el análisis completo del repositorio y escribir `docs/project-audit.md`.
2. Trabaja en la rama `redesign/astro-tailwind` con un commit por fase. Nunca borres archivos del usuario (CV en PDF, imágenes, favicon): muévelos si hace falta. El sitio actual se conserva en `legacy/` hasta verificar paridad funcional.
3. **No inventes datos** (empresas, fechas, certificados, métricas, URLs). Parte del contenido actual de Experiencia y Certificaciones es placeholder. Consérvalo tal cual y lístalo en el reporte final como pendiente del usuario.
4. Precedencia: este brief manda en contenido, estructura y restricciones. Las skills mandan en las decisiones visuales finas que el brief no especifique.
5. **Colisión de nombres:** Impeccable genera sus propios `PRODUCT.md` y `DESIGN.md` en la raíz. Antes de ejecutar `/impeccable init`, copia este archivo a `docs/redesign-brief.md`. Úsalo para responder el contexto que `init` pregunta (audiencia, tono, referencias, restricciones). Al final, el `DESIGN.md` generado con `/impeccable document` debe describir el sistema de diseño resultante.

## 1. Objetivo

Rediseñar el portafolio de **Mrrobotcode** (José, desarrollador backend de República Dominicana) y migrarlo de HTML/CSS/JS vanilla a **Astro + Tailwind CSS**, con paridad funcional y una calidad visual claramente superior.

- **Audiencia:** reclutadores técnicos y clientes freelance.
- **Personalidad:** editorial, tranquilo, técnico, artesanal. Sobrio y elegante, con un guiño de desarrollador. Sin colores llamativos, sin emojis, sin estética retro 80s (descartada).
- **Idiomas:** español por defecto, inglés secundario.

## 2. Skills

Las skills **ya están instaladas y activas**. No las instales ni las reinstales. Úsalas durante todo el trabajo, invocándolas con `$impeccable` o desde `/skills`.

**design-taste-frontend** actúa como contrato de diseño. Léela al inicio de la Fase 2 y consúltala en cada decisión visual. Brief que debe leer:

| Campo | Valor |
|---|---|
| Tipo de página | Portafolio personal, una sola página, dos idiomas |
| Referencias | blog.fsck.com y nico-gomez-dev.netlify.app (sección 3) |
| Debe mantenerse | Animación de iconos del hero, terminal de PowerShell, temas claro/oscuro/sistema, selector ES/EN, paleta neutra |
| Dials iniciales | VARIANCE 5, MOTION 5, DENSITY 3 (ajustables si lo justificas en el reporte) |

**impeccable** se usa en este orden: `init` → `shape` (plan de UX/UI antes de escribir código) → construcción → `critique` → `audit` → `polish` → `document`. Además ejecuta `npx impeccable detect src/` antes de cada fase de cierre y corrige todos los hallazgos.

Revisa **siempre** en tema claro y oscuro. Nada se da por terminado si solo se vio en uno.

## 3. Referencias: qué tomar y qué no

**blog.fsck.com** (editorial, tipográfico)
- Jerarquía por tipografía y espacio en blanco, no por cajas y bordes.
- Una palabra en cursiva serif como acento dentro de un título (por ejemplo "Hi! *Hello.*").
- Metadatos pequeños y discretos (fechas, etiquetas) en monoespaciada.
- Pie de página en columnas con listas cortas ("Elsewhere", "Work").
- Enlace "saltar al contenido" al inicio.

**nico-gomez-dev.netlify.app** (portafolio de desarrollador)
- Hero con identidad fuerte: foto, nombre, rol y línea de ubicación con icono.
- Experiencia: empresa, cargo, rango de fechas, enlace "Ver empresa ↗", descripción y chips de tecnologías.
- Proyectos: vista previa, título, subtítulo de una línea, chips de stack, detalle en modal.
- Habilidades agrupadas por categoría.
- Contacto con un titular propio ("¿Trabajamos juntos?") y formulario con estados claros.

**No copies** textos, imágenes, composiciones exactas ni nombres. Extrae principios, no píxeles.

## 4. Stack requerido

- **Astro** (última estable, salida estática) + **Tailwind CSS** con la integración oficial vigente. Verifica la documentación actual antes de instalar. Sin CSS vanilla salvo variables de tema y casos que Tailwind no cubra.
- **TypeScript** estricto y `astro check` sin errores.
- **i18n nativo de Astro:** `defaultLocale: 'es'`, `prefixDefaultLocale: false`, rutas `/` y `/en/`. Diccionario tipado en `src/i18n/`. El selector navega a la ruta equivalente y guarda la preferencia en `localStorage`. Sin autodetección ni redirecciones automáticas.
- **Iconos:** elimina las CDN de Font Awesome y Devicon. Usa `astro-icon` con sets de Iconify (Lucide para UI; Devicon o Simple Icons para marcas). Verifica que cada icono exista, no inventes nombres. Si una marca no existe, usa un SVG local.
- **Tipografía autohospedada** (Fontsource o la Fonts API de Astro si está estable en la versión instalada). Nada de Google Fonts por CDN.
- **Formulario:** migra de `emailjs-com@3` a `@emailjs/browser`. Claves en `.env` con prefijo `PUBLIC_` y un `.env.example` documentado.
- **Datos en Content Collections** con schema Zod: `projects`, `experience`, `certifications`, `skills`. Los campos de texto son `{ es, en }`. Nada de contenido hardcodeado en componentes.
- **Imágenes** con `astro:assets` (width/height explícitos, formatos modernos, `loading="lazy"` bajo el pliegue).
- Calidad: Prettier con `prettier-plugin-astro` y `prettier-plugin-tailwindcss`. Scripts `dev`, `build`, `preview`, `check`. README con instrucciones.

Estructura sugerida:

```
src/
  components/ (Header, ThemeToggle, LangToggle, MobileMenu, Hero, TerminalWindow,
               TechIconField, Section, ExperienceItem, ProjectCard, Lightbox,
               SkillsFilter, CertificateCard, ContactForm, Footer, Chip)
  content/    (projects, experience, certifications, skills)
  i18n/       (ui.ts, es.json, en.json)
  layouts/    (Base.astro)
  pages/      (index.astro, en/index.astro)
  styles/     (global.css con tokens @theme)
```

## 5. Inventario actual (verifica contra el código real)

El código manda sobre este resumen. Si difieren, documenta la diferencia en la auditoría.

- Proyecto estático: `index.html`, `styles.css`, `app.js`, carpeta `img/`, CV en PDF. Dependencias por CDN: Font Awesome 6, Devicon, Poppins y JetBrains Mono, EmailJS.
- **Orden de secciones:** Hero (id `sobre-mi`) → Experiencia → Proyectos → Habilidades → Certificaciones → Contacto → Footer.
- **Header:** logo "Mrrobotcode", enlaces, selector de tema (claro/oscuro/sistema) y de idioma (ES/EN) a la derecha de los enlaces en desktop. En mobile: menú hamburguesa a pantalla completa con ambos selectores dentro del menú.
- **Hero:** foto circular con insignia "Disponible para trabajar", etiqueta "Backend", título "Hey, soy mrrobotcode", descripción, iconos sociales (GitHub, LinkedIn, correo), botón Descargar CV. A la derecha, terminal de PowerShell que escribe el texto "sobre mí" (ES/EN) línea por línea.
- **Fondo animado (solo en el hero, solo tablet y superior):** cuadrícula de ~100 iconos de tecnologías en escala de grises y muy baja opacidad que reaccionan al mouse por cercanía (radio ~150px).
- **Experiencia:** línea de tiempo vertical con logo de empresa, fechas, cargo, descripción y etiquetas.
- **Proyectos (3):** Sistema de Farmacia, App Web de Barbería, Remove Background App. Clic en la imagen abre modal con galería (anterior/siguiente, cerrar, contador, teclado). Tecnologías y enlaces (demo, GitHub) solo con iconos, sin texto.
- **Habilidades:** filtro lateral (Todas, Frontend, Backend, Otros) y cuadrícula de iconos con nombre. En mobile el filtro es horizontal.
- **Certificaciones:** hoy hay una sola. Con una sola tarjeta no debe estirarse a todo el ancho.
- **Contacto:** formulario (nombre, correo, asunto, mensaje) enviado por EmailJS al correo del usuario.
- **Footer:** "Inspired by midudev".
- Tipografía actual: Poppins. Tema y idioma persisten en `localStorage`.

Deuda técnica a no replicar: transiciones con `transition: all` o con valores inválidos (`0.3` sin unidad), variables mal nombradas (`--bg-secundary`), claves de `localStorage` inconsistentes, listeners duplicados, cálculo de `getBoundingClientRect` de todos los iconos en cada `mousemove`.

## 6. Dirección de diseño

**Concepto:** editorial técnico. La jerarquía la hace la tipografía y el espacio, no los bordes. Superficies planas, radios generosos, movimiento sutil.

**Tipografía**
- **Poppins se mantiene** como fuente principal (decisión del usuario). Si la skill la objeta, no la cambies: propón alternativa en el reporte final.
- Acento editorial: una fuente serif en cursiva para **una palabra** por título (por ejemplo el nombre en el h1). Elige una (Instrument Serif, Fraunces u otra) y justifica la elección.
- JetBrains Mono para metadatos, fechas, etiquetas pequeñas y la terminal.
- Escala fluida con `clamp()`. Texto de lectura 16 a 17px, interlineado ~1.7, ancho máximo ~65ch.

**Color (tokens en `@theme`, variables por tema)**

| Token | Oscuro | Claro |
|---|---|---|
| bg | `#050505` | `#ffffff` |
| surface | `#0a0a0a` | `#f5f5f5` |
| surface-2 | `#111111` | `#ececec` |
| border | `#27272a` | `#e0e0e0` |
| text | `#e4e4e7` | `#1a1a1a` |
| muted | `#a1a1aa` | `#5f5f5f` |
| accent | `#ffffff` | `#000000` |
| status | `#10b981` | `#10b981` |

Puedes afinar los neutros (tintes muy sutiles) si mejora la calidad, documentando los valores finales. El verde se usa **solo** en la insignia de disponibilidad. Contraste mínimo WCAG AA en ambos temas.

**Forma y movimiento**
- Radios: tarjetas `rounded-2xl` o `rounded-3xl`, controles `rounded-xl`, chips `rounded-full`. **Tarjetas sin borde** (superficie contra fondo; anillo solo en `:focus-visible`).
- Movimiento solo con `transform` y `opacity`, 150 a 300ms, una curva de easing definida en tokens. Nunca `transition: all`. Elevación en hover máxima de 4px.
- Revelado al hacer scroll discreto (IntersectionObserver o `animation-timeline: view()` como mejora progresiva).
- `prefers-reduced-motion`: desactiva revelados, escritura de terminal (muestra el texto completo) y la reacción al mouse del fondo.

**Iconos:** una familia por función, tamaños consistentes, objetivos táctiles de al menos 44px, iconos solo con `aria-label` y tooltip, sin texto visible en botones de enlace.

## 7. Especificación por sección

**Header**
- Fijo, fondo translúcido con blur suave; el borde inferior aparece al hacer scroll.
- Enlace activo según la sección visible (IntersectionObserver).
- Desktop: enlaces a la izquierda o centro, selectores de tema e idioma a la derecha. Verifica que 6 enlaces + controles quepan sin saltar de línea; ajusta el breakpoint del menú móvil si hace falta.
- Mobile: hamburguesa animada a X, menú a pantalla completa con aparición escalonada, ambos selectores **solo dentro del menú** (nunca visibles fuera de él). `aria-expanded`, cierre con Escape, bloqueo de scroll, foco gestionado.
- Enlace "saltar al contenido" y `scroll-margin-top` en cada sección.

**Hero**
- Dos columnas en desktop alineadas verticalmente al centro, una columna centrada en mobile.
- Izquierda: foto con insignia al lado, etiqueta, h1 con acento serif en el nombre, descripción, línea de ubicación con icono (solo "República Dominicana", ya presente en el copy), fila de iconos sociales y botón Descargar CV. Derecha: terminal.
- **Conservar** la animación de iconos del fondo, confinada al hero y a tablet o superior (breakpoint actual). Renderiza los iconos en build; el script solo gestiona proximidad con `requestAnimationFrame`, rects cacheados y recálculo en resize.
- **Conservar** la terminal de PowerShell con escritura progresiva del texto en ES/EN. Pon el texto completo en un bloque `sr-only` y marca la animación `aria-hidden`.

**Experiencia**
- Lista ordenada `<ol>` con línea de tiempo vertical (se mantiene). Cada entrada: logo de empresa (gris, color en hover), cargo, empresa, rango de fechas en mono con `<time>`, enlace "Ver empresa ↗" si hay URL, descripción breve y chips de tecnologías.
- Mobile: línea a la izquierda, logo más pequeño, sin desbordes.

**Proyectos**
- Cuadrícula 1/2/3 columnas con altura natural (no alturas fijas en píxeles). Imagen con relación de aspecto fija para evitar CLS.
- Tarjeta: imagen, título, subtítulo de una línea, iconos de tecnologías, iconos de enlaces (demo y GitHub, solo si existen). Hover sutil y `cursor-pointer` en la imagen con indicio visual de ampliación.
- **Lightbox** con `<dialog>` nativo: clic en imagen abre la galería de ese proyecto, tamaño contenido (máx. ~90vw por 80vh, ancho tope ~1100px), botones anterior/siguiente, cerrar con icono de X, contador, flechas y Escape, gestos de swipe en táctil, precarga de la siguiente imagen, foco devuelto al cerrar, responsive.

**Habilidades**
- Conserva el filtro (Todas, Frontend, Backend, Otros): barra vertical en desktop, chips con scroll horizontal en mobile. Rediseña con la misma estética. La cuadrícula alinea al inicio y **no estira** los ítems cuando hay pocos (bug ya corregido antes, no regresar).

**Certificaciones**
- Tarjeta con imagen del certificado, emisor, fecha y enlace. Ancho máximo (~350px) y centrada cuando hay pocas. Reutiliza el Lightbox.

**Contacto**
- Desktop en dos columnas: a la izquierda titular ("¿Tienes un proyecto en mente? ¡Hablemos!"), texto breve, correo directo e insignia de disponibilidad; a la derecha el formulario. Mobile en una columna.
- Campos: nombre, correo, asunto, mensaje, con `<label>` visibles, `autocomplete` correcto, validación en línea y mensajes de error accesibles.
- Estados: reposo, enviando (botón con indicador y deshabilitado), éxito, error con reintento, anunciados en `aria-live`. Campo honeypot oculto y límite de reenvíos en cliente.

**Footer**
- Columnas al estilo fsck: "Redes" (GitHub, LinkedIn, correo), accesos a secciones y crédito "Inspired by midudev" (se conserva) con año. Los iconos sociales del hero se mantienen.

## 8. Tema, idioma y contenido

- **Tema:** claro, oscuro y sistema. Script inline en `<head>` que aplica el tema antes del primer render (sin parpadeo), escucha `prefers-color-scheme` cuando la preferencia es "sistema" y configura la variante `dark` de Tailwind por atributo o clase. El icono del botón refleja la opción elegida.
- **Idioma:** el selector muestra el idioma activo (ES/EN). Traduce **todo**: navegación, hero, terminal, experiencia, proyectos, filtros, certificaciones, formulario, mensajes de estado, `aria-label`s, `<title>` y meta description. Incluye `hreflang` y `lang` por ruta.
- **Copy:** conserva el significado de los textos actuales. Corrige ortografía y tildes (ejemplos: "Barbería", "Módulos", "Facturación", "aspiraciones", "anhelando", "Cuéntame", "programación") y lista los cambios en el reporte. **No uses guiones largos (em dash ni en dash) en ningún texto visible.**

## 9. Accesibilidad, rendimiento y SEO

- Landmarks semánticos, un solo h1, orden de encabezados correcto, foco visible, navegación completa con teclado.
- Objetivos Lighthouse móvil: Accesibilidad, Buenas prácticas y SEO ≥ 95; Rendimiento ≥ 90. CLS cercano a 0.
- Metadatos Open Graph y Twitter, canonical, `@astrojs/sitemap`, `robots.txt`, favicon. Configura `site` en `astro.config`.
- Cero JavaScript innecesario: componentes Astro estáticos; scripts solo donde hay interacción (menú, temas, filtro, lightbox, terminal, fondo, formulario).

## 10. Anti-patrones a evitar

Gradientes en texto, glassmorphism en todas partes, sombras con brillo de neón, tarjetas dentro de tarjetas, rejillas idénticas repetidas sin ritmo, todo centrado, emojis como iconos, `transition: all`, placeholders tipo lorem ipsum, colores saturados sin función, scroll-jacking, animaciones que bloquean la lectura.

## 11. Plan por fases

1. **Auditoría (solo lectura):** recorre todo el repo, inventario de secciones, estilos, scripts, assets, dependencias y bugs. Escribe `docs/project-audit.md` con hallazgos y riesgos. Verifica el inventario de la sección 5.
2. **Plan de diseño:** ejecuta `/impeccable init` y `/impeccable shape` usando este brief. Escribe `docs/redesign-plan.md` (tokens, componentes, decisiones tipográficas, dials finales). Continúa sin esperar aprobación.
3. **Base técnica:** Astro, Tailwind, TypeScript, i18n, tokens de tema, layout, Content Collections, scripts de calidad. Sitio vacío compilando.
4. **Migración por secciones** en este orden: Header, Hero (con terminal y fondo), Experiencia, Proyectos con Lightbox, Habilidades, Certificaciones, Contacto, Footer. Cada una con ES/EN y claro/oscuro funcionando antes de pasar a la siguiente.
5. **Pulido:** `/impeccable critique`, `audit`, `polish`; `npx impeccable detect src/`; Lighthouse; pruebas a 360, 390, 768, 1024, 1280 y 1536px; teclado; lector de pantalla básico; reduced motion.
6. **Cierre:** `/impeccable document` para generar `DESIGN.md`, README actualizado, retiro de `legacy/` solo si la paridad está verificada (si hay duda, déjalo).

## 12. Criterios de aceptación

- [ ] `npm run build` y `astro check` pasan sin errores ni warnings relevantes.
- [ ] Paridad con la sección 5: nada de lo existente desapareció (incluidos fondo animado, terminal, filtro, lightbox, formulario, descarga de CV).
- [ ] Tema claro, oscuro y sistema sin parpadeo; selector de idioma con ES/EN completo.
- [ ] Selectores de tema e idioma visibles solo en el header de desktop o dentro del menú móvil.
- [ ] Sin CDN de iconos ni fuentes; sin dependencias sin usar.
- [ ] Contraste AA, foco visible, objetivos táctiles de al menos 44px, `prefers-reduced-motion` respetado.
- [ ] `impeccable detect` sin hallazgos pendientes.
- [ ] Ningún dato inventado; placeholders listados.

## 13. Reporte final (`docs/redesign-report.md`)

Incluye: resumen de cambios por sección, decisiones de diseño con su justificación (fuente serif, dials finales), correcciones de copy, deuda técnica resuelta, métricas de Lighthouse, y una lista **"Pendiente del usuario"**: claves de EmailJS, logos reales de empresas, certificado real, capturas de proyectos, URLs faltantes y contenido placeholder detectado.