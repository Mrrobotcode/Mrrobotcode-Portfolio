---
name: Mrrobotcode
description: Portafolio editorial técnico, sereno y personal.
colors:
  light-bg: '#ffffff'
  light-surface: '#f5f5f5'
  light-surface-2: '#ececec'
  light-ink: '#1a1a1a'
  light-muted: '#5f5f5f'
  light-border: '#e0e0e0'
  light-accent: '#000000'
  dark-bg: '#0c1218'
  dark-surface: '#172027'
  dark-surface-2: '#24313b'
  dark-ink: '#edf2f5'
  dark-muted: '#b0bdc7'
  dark-border: '#3c4a56'
  dark-accent: '#edf2f5'
  flow-edge: '#aab5c5'
  keycap-logo: '#e3e2d9'
  keycap-muted-mix: '#6a7478'
  keyboard-base-light: '#c4cdd1'
  keyboard-base-dark: '#192630'
  technology-html: '#c84622'
  technology-css: '#205fbb'
  technology-javascript: '#a47a0a'
  technology-typescript: '#2866a4'
  technology-tailwind: '#087e91'
  technology-bootstrap: '#65529c'
  technology-figma: '#a74554'
  technology-csharp: '#4c7b35'
  technology-dotnet: '#5650a1'
  technology-node: '#397b37'
  technology-express: '#30343b'
  technology-sql: '#285c85'
  technology-mysql: '#246c8e'
  technology-sqlserver: '#a43e3e'
  technology-postgresql: '#3b6583'
  technology-supabase: '#287c5a'
  technology-apache: '#a44950'
  technology-docker: '#147caa'
  technology-netlify: '#087c7e'
  technology-git: '#c54c30'
  technology-npm: '#b4373a'
  technology-pnpm: '#9b7024'
typography:
  about-heading:
    fontFamily: 'Poppins, sans-serif'
    fontSize: '32px'
    fontWeight: 500
    lineHeight: 1.2
  skill-output:
    fontSize: '24px'
  display:
    fontFamily: 'Poppins, sans-serif'
    fontSize: 'clamp(2.5rem, 4.3vw, 3.65rem)'
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: '-0.035em'
  accent:
    fontFamily: 'Instrument Serif, serif'
    fontSize: 'inherit'
    fontWeight: 400
  heading:
    fontFamily: 'Poppins, sans-serif'
    fontSize: 'clamp(1.875rem, 3vw, 2.75rem)'
    fontWeight: 500
    lineHeight: 1.2
  signature:
    fontFamily: 'Instrument Serif, serif'
    fontSize: '36px'
    fontWeight: 400
    lineHeight: 1.15
  signature-mobile:
    fontFamily: 'Instrument Serif, serif'
    fontSize: '36px'
    lineHeight: 1.15
  folio-title:
    fontFamily: 'Poppins, sans-serif'
    fontSize: '18px'
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: 'Poppins, sans-serif'
    fontSize: '16px'
    fontWeight: 400
    lineHeight: 1.7
  metadata:
    fontFamily: 'Poppins, sans-serif'
    fontSize: '14px'
    fontWeight: 400
  project-title:
    fontFamily: 'Poppins, sans-serif'
    fontSize: 'clamp(26px, 2.6vw, 36px)'
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: '-0.025em'
  project-title-min:
    fontSize: '26px'
  project-title-max:
    fontSize: '36px'
  project-title-mobile:
    fontSize: '28px'
  field:
    fontFamily: 'Poppins, sans-serif'
    fontSize: '16px'
    fontWeight: 400
  contact-submit:
    fontFamily: 'Poppins, sans-serif'
    fontSize: '16px'
    fontWeight: 500
  skill-filter:
    fontFamily: 'Poppins, sans-serif'
    fontSize: '18px'
    fontWeight: 400
  skill-filter-mobile:
    fontFamily: 'Poppins, sans-serif'
    fontSize: '18px'
    fontWeight: 400
  skill-helper-mobile:
    fontFamily: 'Poppins, sans-serif'
    fontSize: '13px'
  footer-signature:
    fontFamily: 'Instrument Serif, serif'
    fontSize: '44px'
    fontWeight: 400
    lineHeight: 1
    letterSpacing: '-0.025em'
  footer-signature-small:
    fontFamily: 'Instrument Serif, serif'
    fontSize: '40px'
    fontWeight: 400
    lineHeight: 1
  footer-link:
    fontFamily: 'Poppins, sans-serif'
    fontSize: '15px'
rounded:
  control: '12px'
  media: '16px'
  surface: '24px'
spacing:
  small: '12px'
  medium: '24px'
  large: '40px'
  section: '80px'
components:
  button-primary:
    backgroundColor: '{colors.light-accent}'
    textColor: '{colors.light-bg}'
    rounded: '{rounded.control}'
    padding: '12px 24px'
    height: '48px'
  button-icon:
    rounded: '{rounded.control}'
    size: '44px'
---

# Design System: Mrrobotcode

## Overview

**Creative North Star: "Editorial técnico"**

Identidad tipográfica, trabajo real y geometría tangible. Neutros, composiciones abiertas y espacio para leer. El brief original está preservado en docs/redesign-brief.md; las decisiones posteriores del usuario tienen precedencia.

El hero combina la introducción y un único logo tecnológico 3D de mayor escala. La biografía ocupa una sección independiente antes de Experiencia. El trabajo real se presenta en composiciones abiertas, con acciones de galería legibles. Teclado 3D, formulario abierto y footer neutro comparten una malla tenue continua por toda la página.

**Key Characteristics:**

- Poppins y acento Instrument Serif.
- Neutros editoriales, oscuro azul legible y tonos tecnológicos apagados.
- Un logo 3D protagonista dentro del hero y teclado físico con controles DOM accesibles.
- Capturas reales superpuestas, biografía completa y composiciones abiertas.
- Formulario y footer minimalistas, malla global, cursor circular suave y reduced motion del sistema.

## Colors

Los tokens bg, surface, surface-2, ink, muted, border y accent cambian por data-theme. El footer usa los mismos tokens del resto de la página y fondo transparente para conservar la malla. El tema oscuro mantiene azul profundo, texto claro y separación visible en capturas. El logo protagonista conserva su matiz tecnológico y cantos metálicos. Tapas del teclado mezcladas un 22% con keycap-muted-mix y multiplicadas por 0.88; logos marfil con cantos tecnológicos. Las capturas mantienen sus colores reales.

## Typography

Poppins 400/500/600 e Instrument Serif cursiva autohospedadas. Lectura de 16px y metadatos de 14px. Sobre mí usa encabezado de 32px, o 30px en móvil, subtítulo de 18px y firma de 36px. Se retira la línea decorativa de tres verbos. Proyectos mantienen su clamp de 26px a 36px, o 28px móvil. Campos y envío de 16px. Firma del footer de 44px, o 40px bajo 1024px. Filtros de 18px en todos los tamaños; acción de galería de 16px y objetivo mínimo de 44px. Los cuatro subtítulos de sección solicitados se retiran en ambos idiomas.

## Layout

Marco de 1296px, interior de hasta 1200px y márgenes de 24/40/48px. Hero de dos columnas desde 1024px, con escena de 400px; 300px bajo 1024px y 260px bajo 640px. La sección sobre-mi es independiente y sigue al hero inicio. Firma e introducción a la izquierda, tres párrafos a la derecha; apilado bajo 640px.

Experiencia dispone empresa, fecha, cargo y descripción en una sola columna de lectura, con línea fina y nodo concéntrico; el espacio lateral en escritorio responde a esa petición. Proyectos mantienen las cuatro composiciones alternadas. La acción Ampliar galería queda bajo la composición, alineada a su inicio y junto al contador. Certificado utiliza la misma acción bajo su imagen. Filtros de habilidades sobre el teclado; se distribuyen en dos columnas bajo 768px para conservar etiquetas de 18px y objetivos táctiles. La escena conserva seis/cuatro columnas y botones DOM proyectados. Contacto usa dos columnas desde 1024px. El footer conserva firma, correo, redes y navegación sin campo de color; tres columnas en escritorio, apilado bajo 768px.

## Elevation & Depth

Proyectos sin panel ni fondo propio: profundidad mediante capturas en planos DOM, perspectiva de 1100px, desplazamientos Z de 12/24px e inclinación con puntero. El último proyecto y el certificado añaden dos planos decorativos de apoyo en surface/surface-2, con rotaciones de -7/4 grados y Z de -20/-10px; no representan capturas nuevas. La composición completa comparte la inclinación GSAP. Sombra de las imágenes: 0 18px 44px -28px #0008. Experiencia y certificado abiertos. El hero usa un único SVG extruido y biselado, con cámara calculada desde su boundingSphere para mantenerlo visible durante el giro. El teclado combina tapas redondeadas físicas, caras marfil de los logos con cantos tecnológicos y base compartida. Materiales Standard rugosos y luz contenida definen su profundidad; no usa mapas de sombra ni clearcoat. Hover y foco visible hunden la tecla, y mantener pulsado aumenta el hundimiento. En oscuro las capturas y el certificado añaden contorno y sombra propios para separarse del fondo. Header como única superficie con blur; borde al desplazar, dialog con scrim neutro y foco de 2px separado 4px.

## Shapes

Controles de navegación y CV con radio de 12px. Formulario con campos transparentes rectos y borde inferior; envío compacto de texto y flecha sobre fondo de tinta. Proyectos, experiencia y certificado sin contenedor de tarjeta. Los logos del hero conservan sus siluetas SVG extruidas. Teclas de RoundedBoxGeometry (0.96 × 0.43 × 0.96, radio 0.09); el selector usa subrayado para el filtro activo.

## Components

Header con wordmark, guiño de código, navegación activa neutra y controles a la derecha. En móvil los selectores quedan dentro del dialog, con Escape, foco contenido y scroll bloqueado. El panel del tema abre arriba y alineado al inicio de su control (above-start), con límites de viewport y scroll interno; el desktop conserva below-end.

TechFlow.astro y tech-flow.ts eligen seis tecnologías al azar entre 30 y muestran un solo mesh de 2.8 unidades. Cambia de tecnología al pasar de canto durante el giro de 0.3 rad/s; el cursor local modifica sentido, velocidad e inclinación con quickTo. logo-layout.ts calcula la distancia de cámara a partir del aspect ratio y la mayor boundingSphere, con margen de 1.14 y flotación de 0.12. Se retira orbit-layout.ts y se sustituye su prueba por hero-logo.test.mjs. Render suspendido fuera de pantalla y con pestaña oculta; DPR máximo1.4, reduced motion estático y un SVG como alternativa visual. Se conservan los 30 SVG de la biblioteca en el DOM, pero sólo se construyen seis geometrías por visita.

About.astro mantiene título, firma y tres párrafos completos en su propia sección. Se retira el fondo de iconos del hero, junto con su componente, estilos e interacción. Mesh.astro cubre hero, contenido y footer dentro de portfolio-world, a opacidad 0.04. Su deriva GSAP de 18s se detiene con pestaña oculta y reduced motion. Sin botón de pausa por petición del usuario.

ProjectShowcase sustituye ProjectCard con cuatro composiciones abiertas y alternadas. Usa capturas reales de inventario, facturación y administración como portadas, con dos imágenes secundarias superpuestas donde existen. El proyecto de imagen única y CertificateCard usan planos de apoyo decorativos y la misma inclinación GSAP del conjunto (0.65s power3.out). Tecnologías con iconos y nombres visibles; enlaces de destino sólo cuando existen. Las galerías conservan sus imágenes reales, flechas, swipe, contador, precarga y retorno de foco; el certificado mantiene la validación externa. La acción de galería usa texto de 16px, icono expand y contraste de tinta; no se superpone a las capturas.

SkillsFilter.astro, skills.ts y skills-scene.ts construyen 21 teclas RoundedBoxGeometry de tonos apagados con SVG extruidos de cara marfil y cantos tecnológicos. Los logos miden 0.51 unidades, usan profundidad de 0.1 del ancho SVG y posición Y de 0.245. Materiales MeshStandardMaterial sin clearcoat ni mapas de sombra; densidad máxima de 1.15. El conjunto responde sólo al cursor de su región con inclinación de hasta ±0.035/±0.045 rad y quickTo de 0.3s. La cámara ortográfica ajusta seis o cuatro columnas. Los botones DOM se proyectan usando la matriz mundial actual del conjunto y sólo actualizan posiciones cuando cambian más de 0.2px; no hay escrituras DOM en reposo. Nombres accesibles, lectura activa y activación por cursor, teclado o toque. Hover y foco visible hunden 0.065 unidades. Pointerdown hunde 0.13 unidades en 0.06s, con escala 0.99; soltar vuelve en 0.16s al hover o reposo. El teclado reproduce ese pulso al activar. Cada estado interrumpe los tweens previos y conserva el relieve en 1. Todos los filtros redistribuyen las teclas (0.65s expo.out) y conservan aria-pressed, aria-controls y recuento anunciado. SVG y nombres visibles permanecen como grid fallback. Carga perezosa a 150px y render bajo demanda, con un único RAF coalescido durante los tweens. Reduced motion elimina desplazamientos e inclinación. Limpieza de observadores, tweens, geometrías y materiales; pérdida de WebGL vuelve al grid.

ContactForm presenta labels visibles y campos transparentes subrayados de 16px. Mensaje de tres filas y botón compacto de 48px junto a la indicación de campos obligatorios, apilados en móvil. Conserva la lógica EmailJS, validación con aria-describedby, carga perezosa, estado ocupado, honeypot y espera de 30s. No se envían correos reales en QA.

Footer.astro y footer.css forman un cierre neutro transparente sobre la malla, con firma serif de44/40px y correo en tono muted. Conserva redes, navegación, crédito y retorno a inicio, objetivos de 44px y foco semántico. Sin copyright ni año.

cursor.ts aporta un anillo de 30px y punto de 4px, con mix-blend-mode difference y seguimiento GSAP quickTo de 0.16s. El anillo escala a 1.35 sobre controles y a 0.82 al pulsar. Sólo funciona con puntero fino, hover y ausencia de reduced motion; usa el cursor nativo en campos, teclado y touch. Se mueve dentro del diálogo abierto para conservar su visibilidad y no intercepta eventos.

navigation.ts anima los enlaces internos con ScrollToPlugin (0.9s power3.inOut), offset de 96px y autoKill. Guarda el scroll-behavior inline, fuerza auto durante el tween y lo restaura al completar o interrumpir. Actualiza el hash al activar y enfoca el destino al terminar; con reduced motion el salto es inmediato.

## Do's and Don'ts

- Usar assets y datos existentes; no inventar enlaces, compañías, métricas ni certificados.
- Revisar ambos temas, ES/EN, móvil, teclado y reduced motion.
- Mantener los tres párrafos completos y las composiciones de proyectos, experiencia y certificado abiertas.
- Mantener el certificado alineado al contenido; separar planos decorativos de las capturas reales y compartir la inclinación del conjunto.
- Mantener el logo 3D dentro del hero y el movimiento del teclado dentro de su región; el cursor circular sigue el puntero sólo en dispositivos compatibles.
- Conservar los tonos tecnológicos apagados de las teclas y las caras marfil con cantos tecnológicos de sus logos en ambos temas.
- Conservar formulario abierto, footer neutro y malla global continua sin control de pausa; respetar reduced motion.
- Usar transform/opacity y quickTo con cleanup; conservar lectura sin JavaScript.
- No usar transition: all, fuentes o iconos por CDN, neón, gradientes, scroll-jacking ni emojis.
