⚠️ DEGRADED: single-context (las dos evaluaciones independientes fallaron por límite de uso del servicio).

## Critique

Objetivo: src/pages/index.astro y /en/. Evidencia: capturas locales docs/qa de los seis anchos en ambos temas, inspección de las referencias, código y pruebas. Sin overlay inyectado; no se afirma que exista. Questions skipped: el usuario autorizó continuar y especificó la revisión de experiencia, proyectos, certificado, header y terminal.

El sistema expresa una dirección editorial técnica reconocible: contraste Poppins/serif, fotografía personal, PowerShell y capturas de trabajo real. Las secciones ya tienen composiciones distintas: hero dividido, timeline, proyectos amplios, filtro lateral, certificado horizontal y formulario dividido.

| Heurística            | Puntuación /4 | Evidencia o límite                                                   |
| --------------------- | ------------- | -------------------------------------------------------------------- |
| Estado visible        | 3             | Tema activo, filtros y mensajes del formulario                       |
| Lenguaje del usuario  | 3             | ES/EN completo; texto autobiográfico necesita confirmar vigencia     |
| Control y libertad    | 4             | Escape, navegación nativa, cierre y foco de regreso                  |
| Consistencia          | 4             | Tokens y componentes compartidos                                     |
| Prevención de errores | 3             | Validación, honeypot y cooldown de cliente                           |
| Reconocimiento        | 4             | Secciones nombradas, campos etiquetados y controles con nombres      |
| Eficiencia experta    | n/a           | Portfolio de exploración                                             |
| Estética y síntesis   | 3             | Jerarquía más clara; terminal larga conserva el contenido solicitado |
| Recuperación          | 3             | Reintento y correo directo; falta verificar servicio real            |
| Ayuda y documentación | n/a           | No es herramienta operativa                                          |
| Total                 | 27/32         | Valoración del autor, no score externo                               |

Se corrigieron como prioridades: logo demasiado pequeño, proyectos recortados, certificado aislado en el centro, header de poca jerarquía, captura full-page inválida por lazy loading, contraste y nombres accesibles. La composición de certificado a la izquierda responde a la corrección explícita del usuario.

## Audit

Integridad: la migración conserva el material y las funciones verificadas. 40 binarios preservados por SHA-256 y cinco archivos de texto equivalentes al original tras normalizar finales de línea Windows. Ver docs/qa/asset-integrity.json.

| Dimensión      | /4    | Alcance                                                         |
| -------------- | ----- | --------------------------------------------------------------- |
| Accesibilidad  | 3     | Axe limpio y teclado; sin prueba manual con NVDA                |
| Rendimiento    | 4     | Lighthouse móvil 100 en ambas rutas                             |
| Temas          | 4     | Ambos temas y seguimiento del sistema comprobados               |
| Responsive     | 4     | 24 variantes, sin desbordes; swipe sintetizado                  |
| Implementación | 3     | Check/build y funciones comprobadas; servicio externo pendiente |
| Total          | 18/20 | Puntuación interna con límites explícitos                       |

P0/P1 pendientes en el alcance probado: ninguno detectado. Límite de publicación: verificar EmailJS real, contenido marcado para confirmar y dominio/configuración del despliegue. No hay datos nuevos inventados para rellenar estos huecos.

## Polish

Se corrigió al nivel de componente: dimensión de logos, proporción de imágenes generadas, contraste de metadatos, nombre accesible que incluye texto visible, texto de párrafos con text-wrap: pretty y formato Prettier. Se probaron éxito y error con transporte EmailJS simulado, reintento, bloqueo de reenvío y capítulos de Sobre mí. No se envió correo.

El detector de render deja una advertencia intencional: cursiva serif del hero, exigida por el brief. Ignore persistido exclusivamente para Hero. El detector fuente no reporta hallazgos. Las advertencias adicionales del inspector de taste sobre mono, tamaños de metadatos, heading de contacto y movimiento no invalidan las restricciones expresas del brief y están explicadas en el reporte. No se afirma una aprobación independiente ni cero FAIL de taste.

Disposición: cambios listos para revisión local; pendientes del propietario documentados, legacy conservado, sin publicación. Las capturas y resultados son evidencia de Chrome local, no de un dispositivo físico ni de un lector de pantalla humano.
