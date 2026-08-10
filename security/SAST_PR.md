# SAST in pull requests

We keep static analysis **blocking** for high findings, advisory for medium.

## Suggested PR workflow steps

```yaml
# fragment — merge into .github/workflows/pr-quality.yml
- name: Semgrep SAST
  uses: semgrep/semgrep-action@v1
  with:
    config: >-
      p/owasp-top-ten
      p/typescript
    generateSarif: "1"

- name: Upload SARIF
  uses: github/codeql-action/upload-sarif@v3
  if: always()
  with:
    sarif_file: semgrep.sarif

- name: npm audit (prod)
  run: npm audit --omit=dev --audit-level=high
```

## Rules of engagement

- Secrets: fail the PR if gitleaks / trufflehog reports a live credential.
- Do not blanket-ignore `eval` findings in test helpers without a ticket.
- Dependency CVEs: upgrade or justify with an expiry date in the PR body.
