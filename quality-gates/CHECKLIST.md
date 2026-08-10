# Quality gates checklist

Use before merging to `main` / cutting a release.

## Required

- [ ] Unit tests green on the changed services
- [ ] Contract tests published / verified for touched consumer↔provider pairs
- [ ] SAST: no new **high** findings (see `security/SAST_PR.md`)
- [ ] Critical path e2e smoke on ephemeral env (`quality-gates/ephemeral-env.md`)
- [ ] k6 smoke thresholds pass (error rate & p95) against ephemeral API
- [ ] CHANGELOG / release notes updated if user-facing

## Release extras

- [ ] Migration rollback rehearsed (if schema change)
- [ ] Feature flags default-safe
- [ ] On-call notified of risky areas

## Exit criteria

Any unchecked **Required** item ⇒ no merge. Exceptions need an EM approval comment on the PR.
