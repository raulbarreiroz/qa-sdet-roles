# Engineering review — baseline

Static inventory of the default branch and the three level branches on 2026-12-17. The baseline default branch contained only README.md; the existing labs remain intact. This is a preliminary engineering assessment, not a security certification or execution result.

| Branch | Tracked files | Implementation evidence | Gap |
| --- | ---: | --- | --- |
| junior | 10 | Library regression — Playwright page objects and API/UI specs | Requires separately running API/UI. |
| semi-senior | 10 | Data-driven runner — JSON/YAML cases, CI configuration and k6 example | Runner requires a reachable API; empty selected suites can pass. Grafana is a stub; no measured load result. |
| senior | 12 | Shift-left contracts — Pact stubs, quality gates and security checklists | Provider verification catches failures without failing tests; no proven provider verification or active SAST pipeline. |

## Baseline rubric (provisional, not a candidate score)

| Criterion | Earned | Maximum |
| --- | ---: | ---: |
| Technical accuracy | 13 | 25 |
| Depth and complexity | 14 | 20 |
| Runnable implementations (static evidence only) | 8 | 20 |
| Code quality | 5 | 10 |
| Documentation | 7 | 10 |
| Automated checks present | 5 | 10 |
| Presentation | 2 | 5 |
| Total | 54 | 100 |

Credit is limited to repository artifacts; no integration, external service, scale or deployment execution was verified. Zero automated-check credit means no meaningful executable test suite found in the baseline branch inventory. Scores are a subjective prioritization aid, not measured proficiency.

## Proposed iteration

Make all critical gates fail closed, provision isolated fixtures and collect contract/performance evidence.

Acceptance: documented fixtures, deterministic positive and negative assertions, failure semantics, explicit environmental limitations, and independently inspectable test results. The new portable lab is an initial bounded improvement; earlier branches still require individual integration and security validation.
