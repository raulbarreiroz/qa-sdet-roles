# Library app regression (junior)

```bash
npm install
npx playwright install chromium
APP_URL=http://localhost:4173 API_URL=http://localhost:4000 npm test
npm run report
```

HTML report lands in `playwright-report/` (`open: 'never'` so CI stays headless).
Page objects live under `pages/`; specs under `tests/`.
