# Quality engineering and SDET

A technical knowledge base organized by role and increasing engineering complexity. Independent labs demonstrate design decisions, implementations and trade-offs; they are not production systems or claims of professional seniority.

[Portfolio](https://raulbarreiroz.github.io/portfolio-design-lab/) · [Engineering standard](docs/ENGINEERING_STANDARD.md)

## Explore the labs

| Level | Project | Setup |
| --- | --- | --- |
| [junior](https://github.com/raulbarreiroz/qa-sdet-roles/tree/junior) | Library regression — Playwright page objects and API/UI specs | [Run instructions](https://github.com/raulbarreiroz/qa-sdet-roles/blob/junior/SETUP.md) |
| [semi-senior](https://github.com/raulbarreiroz/qa-sdet-roles/tree/semi-senior) | Data-driven runner — JSON/YAML cases, CI configuration and k6 example | [Run instructions](https://github.com/raulbarreiroz/qa-sdet-roles/blob/semi-senior/SETUP.md) |
| [senior](https://github.com/raulbarreiroz/qa-sdet-roles/tree/senior) | Shift-left contracts — Pact stubs, quality gates and security checklists | [Run instructions](https://github.com/raulbarreiroz/qa-sdet-roles/blob/senior/SETUP.md) |

## Portable reference implementation

Fail-closed release gate over explicit test outcomes and unique required check IDs.

Run from the repository root:

```sh
python3 -m unittest discover -s lab -p "test_*.py"
```

- [Implementation](lab/quality_gate.py)
- [Tests](lab/test_quality_gate.py)

Local decision logic, not an integration with a CI provider. A real gate requires trusted job identity, artifacts and a protected branch policy.

## Engineering considerations

- **junior:** Requires separately running API/UI.
- **semi-senior:** Runner requires a reachable API; empty selected suites can pass. Grafana is a stub; no measured load result.
- **senior:** Provider verification catches failures without failing tests; no proven provider verification or active SAST pipeline.

[Engineering review and next improvements](docs/ENGINEERING_REVIEW.md).
