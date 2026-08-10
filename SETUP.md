# Setup — Library regression suite (junior)

Playwright + Page Object Model contra API/UI de la app biblioteca.

## Requisitos
- Node.js 18+
- npm

## Instalar y correr

```bash
npm install
npx playwright install
npm test
```

UI mode:

```bash
npm run test:ui
```

Ver reporte HTML:

```bash
npm run report
```

## Cómo probar
1. Ajusta `BASE_URL` / endpoints en `playwright.config.ts` o variables de entorno si apuntas a otro entorno.
2. `npm test` debe generar `playwright-report/`.
3. Revisa Page Objects en `pages/` y specs en `tests/`.

Nota: si no tienes la app biblioteca levantada, algunos tests fallarán por conexión; los POMs y la config igual sirven como plantilla.
