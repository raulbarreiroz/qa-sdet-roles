# Setup — Modular QA framework + load (semi-senior)

Runner data-driven (JSON/YAML), workflow CI y script k6 para ~100 VUs.

## Requisitos
- Node.js 18+
- npm
- k6 (opcional, para carga): https://k6.io/docs/get-started/installation/

## Tests funcionales

```bash
npm install
npm test
npm run test:smoke
```

El runner está en `framework/runner.mjs` y lee datos parametrizados del framework.

## Carga (k6)

```bash
k6 run load/library_browse.js
```

Importa el stub de Grafana desde `load/grafana-dashboard-stub.json` si quieres visualizar métricas.

## CI
Mira `.github/workflows/` — el pipeline ejecuta la matriz de tests en PRs.

## Cómo validar
1. `npm test` sale 0 con datos locales.
2. `k6 run` muestra p95/p99 y checks.
3. En GitHub Actions, el workflow de la rama debe aparecer en la pestaña Actions tras un push.
