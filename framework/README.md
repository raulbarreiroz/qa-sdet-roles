# Semi-senior QA framework

- `framework/` — JSON/YAML cases + Node runner
- `.github/workflows/qa.yml` — CI with stub API + optional k6
- `load/` — 100 VU browse script + Grafana dashboard JSON stub

```bash
npm install
API_URL=http://localhost:4000 npm test
k6 run load/library_browse.js
```
