# Ephemeral environments

PRs spin a short-lived stack so QA is not blocked on shared staging.

## Shape

1. CI builds images tagged `pr-<number>`.
2. Helm/Kustomize overlay deploys namespace `lib-pr-<number>`.
3. Ingress host: `pr-<number>.qa.example.com`.
4. Seed job loads a trimmed fixture set (not full prod dump).
5. On PR close / idle 24h → namespace deleted.

## What we run there

- Playwright smoke (subset of junior suite)
- Pact provider verification against the PR's services
- k6 at **10 VUs** only (cost control); full 100 VU stays on nightly

## Tips that saved us pain

- Put DB in the namespace (tiny Postgres) — do not share staging DB.
- Inject `PACT_BROKER` + Git SHA so contracts correlate to the PR.
- Fail closed if the seed job errors; flaky empty catalogs waste hours.
