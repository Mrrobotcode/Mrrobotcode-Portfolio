# Mrrobotcode

Portafolio de José Mercedes en Astro estático, Tailwind CSS 4 y TypeScript estricto. Español en `/`, inglés en `/en/`. Dominio: https://mrrobotcode.dev.

## Desarrollo

Node.js 22.12 o posterior; se recomienda Node 24.

```sh
npm ci
cp .env.example .env
npm run dev
```

En PowerShell: `Copy-Item .env.example .env`. Si ya existe `.env`, conserva sus valores. El sitio puede leerse y navegarse sin configurar EmailJS; el formulario muestra un mensaje si faltan claves.

```sh
npm run check
npm test
npm run build
npm run preview
npm run format:check
```

`npm run format` aplica Prettier con los plugins de Astro y Tailwind. Si el entorno restringe la telemetría de Astro, define `ASTRO_TELEMETRY_DISABLED=1` antes de ejecutar comandos.

## Contenido y assets

- `src/content/*.json`: cuatro colecciones validadas por Zod en `src/content.config.ts`. Textos `{ es, en }`.
- `src/i18n/es.json`, `en.json`: interfaz, estados, etiquetas accesibles y SEO. `ui.ts` exige la misma estructura.
- `src/assets/img`: 38 imágenes originales, optimizadas a WebP en build por astro:assets.
- `public/`: CV ES/EN, favicon, imagen social y robots.
- `legacy/public/`: copia íntegra del sitio original, preservada como referencia.
- `PRODUCT.md` y `DESIGN.md`: producto y sistema visual resultante. El brief original está en `docs/redesign-brief.md`.

## EmailJS

Configura `PUBLIC_EMAILJS_PUBLIC_KEY`, `PUBLIC_EMAILJS_SERVICE_ID` y `PUBLIC_EMAILJS_TEMPLATE_ID` en `.env` y en el entorno de Netlify antes del build. Son identificadores públicos del SDK browser; nunca añadas claves privadas. `.env` está ignorado por Git.

La plantilla debe aceptar `from_name`, `from_email`, `subject`, `message` y `to_email`. Correo de destino y perfiles están en `src/content/profile.ts`. Verifica la plantilla y la lista de dominios permitidos con el propietario. No se envían mensajes reales durante QA.

## Pruebas de navegador

Con Chrome instalado y el preview corriendo:

```sh
node tests/browser.mjs
```

Para otra URL en PowerShell: `$env:QA_URL='http://127.0.0.1:4322'; node tests/browser.mjs`. La matriz cubre seis anchos, dos idiomas y ambos temas, axe, menú, galerías, filtro, validación y un envío simulado. El transporte real de EmailJS se intercepta. Resultados y capturas locales quedan en `docs/qa/`; las capturas no se versionan.

## Despliegue

Netlify usa `npm run build` y publica `dist`. Las rutas son estáticas; no añadir la antigua reescritura SPA `/*` a index.html. Canonical, hreflang, sitemap y robots apuntan a mrrobotcode.dev. Cambia `site` y robots si cambia el dominio.

Estado, métricas y pendientes de contenido en `docs/redesign-report.md`.
