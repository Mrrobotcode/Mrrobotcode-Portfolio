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
  dark-bg: '#050505'
  dark-surface: '#0a0a0a'
  dark-surface-2: '#111111'
  dark-ink: '#e4e4e7'
  dark-muted: '#a1a1aa'
  dark-border: '#27272a'
  dark-accent: '#ffffff'
  status: '#10b981'
typography:
  display:
    fontFamily: 'Poppins, sans-serif'
    fontSize: 'clamp(2.75rem, 5.3vw, 4.75rem)'
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: '-0.035em'
  accent:
    fontFamily: 'Instrument Serif, serif'
    fontWeight: 400
    fontSize: 'inherit'
  heading:
    fontFamily: 'Poppins, sans-serif'
    fontSize: 'clamp(1.875rem, 3vw, 2.75rem)'
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: 'Poppins, sans-serif'
    fontSize: '16px'
    fontWeight: 400
    lineHeight: 1.7
  terminal:
    fontFamily: 'JetBrains Mono, monospace'
    fontSize: '13px'
    fontWeight: 400
    lineHeight: 1.85
  metadata:
    fontFamily: 'JetBrains Mono, monospace'
    fontSize: '12px'
    fontWeight: 400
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

Editorial técnico: tipografía que identifica a José, trabajo real como evidencia y PowerShell como gesto personal. Neutros, superficies planas y espacios amplios. El brief original está preservado en docs/redesign-brief.md. Las decisiones del usuario posteriores tienen precedencia: certificados a la izquierda, proyectos con capturas protagonistas, experiencia y logo con mejor jerarquía, header refinado y Sobre mí interactivo.

## Colors

Los tokens semánticos bg, surface, surface-2, ink, muted, border y accent cambian por data-theme. Verde exclusivamente en el punto de disponibilidad. Texto de las insignias en ink para contraste. No se cambian los colores de capturas o certificados originales. El logo de empresa usa una base blanca para ser legible en ambos temas.

## Typography

Poppins 400/500/600 autohospedada. Instrument Serif cursiva en el nombre del hero y cierre de contacto; no sustituir Poppins. JetBrains Mono para terminal, fechas y pequeños metadatos. Lectura general a 16px, 1.7 a 1.85 de interlineado y hasta 65ch. Metadatos de 12 a 14px. Titulares fluidos, sin mayúsculas decorativas ni guiones largos visibles.

## Layout

Marco de 1296px con interior de hasta 1200px, márgenes simétricos de 24/40/48px. Header desktop desde 1280px para que los seis enlaces y controles quepan. Menú dialog por debajo. Hero de dos columnas desde 1024px y una columna centrada en móvil. Experiencia en timeline y ficha de dos columnas. Proyectos en una o dos columnas, altura natural y capturas contenidas completas. Esta modificación de la cuadrícula inicial de tres columnas responde al pedido posterior de dar protagonismo al trabajo. Habilidades en columnas acotadas, sin estirar ítems, filtro vertical desde 768px. Certificado horizontal con ancho máximo 860px y alineado a la izquierda, una columna en móvil. Contacto en dos columnas desde 1024px.

## Elevation & Depth

Superficies distinguidas por tono, sin sombras en reposo ni bordes de tarjeta. Borde del header únicamente al desplazar; línea fina para timeline. El header es la única superficie con blur. Dialog usa scrim neutro. Foco de 2px con separación de 4px.

## Shapes

Controles de 12px, imágenes de 12 a 16px, superficies principales de 24px. Pills solo para disponibilidad y filtros móviles. Mínimo táctil de 44px en botones.

## Components

Header con wordmark, guiño de código, navegación activa sobre superficie neutra y controles a la derecha. En móvil ambos selectores quedan dentro del dialog, con Escape, foco contenido y scroll bloqueado.

Terminal con cabecera PowerShell, tres botones de capítulos y Leer todo. El contenido completo existe en HTML y en bloque accesible; la presentación animada está oculta al lector. Fondo de 105 SVG desde 600px, proximidad mediante RAF y rectángulos cacheados. Reduced motion desactiva animación conservando texto.

ProjectCard usa una bandeja neutra que presenta la captura completa; datos quedan fuera de la imagen. Iconos de stack y enlaces con nombre accesible. Lightbox dialog de hasta 1100px/90vw y 80dvh, flechas, swipe, contador, precarga y retorno de foco. CertificateCard reutiliza el lightbox y ofrece validación externa mediante la URL existente.

Formulario con labels visibles, validación conectada por aria-describedby, envío perezoso de EmailJS, botón deshabilitado durante envío, éxito/error anunciado, honeypot y espera de 30s entre intentos. Son controles de cliente, no sustituyen la configuración antispam del proveedor.

## Do's and Don'ts

- Usar assets y datos existentes; no inventar enlaces, compañías, métricas ni certificados.
- Revisar claro y oscuro, ES/EN y móvil antes de cerrar cambios.
- Animar transform/opacity durante 150 a 300ms con cubic-bezier(0.16,1,0.3,1); conservar lectura sin JavaScript.
- No usar transition: all, fuentes o iconos por CDN, neón, gradientes, scroll-jacking o emojis.
- Mantener el certificado alineado al contenido, conforme a la última indicación del usuario.
