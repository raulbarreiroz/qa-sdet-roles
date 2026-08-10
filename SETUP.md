# Setup — Shift-Left contracts + quality gates (senior)

Contratos Pact (5 servicios), notas SAST y criterios de release.

## Requisitos
- Node.js 18+ (si corres proveedores/consumidores locales)
- Pact CLI / `@pact-foundation/pact` según stubs en `contracts/`

## Contratos

```bash
# Lee primero
cat contracts/README.md

# Estructura
# contracts/consumers/  → tests consumer-driven
# contracts/providers/  → verificación de proveedores
```

Sigue el README de `contracts/` para publicar/verificar pacts (broker local o remoto).

## Security / SAST
Revisa `security/` para el checklist de análisis estático en PRs (Sonar/Snyk/OWASP ZAP notes).

## Quality gates
Abre `quality-gates/` y aplica los umbrales (cobertura, vulnerabilidades, tiempos) antes de merge/release.

## Cómo probar el flujo
1. Genera un pact desde un consumer stub.
2. Verifica el provider correspondiente.
3. Cruza el resultado con el checklist de Quality Gates (pass/fail).
4. Confirma que el PR template/workflow SAST está documentado en `security/`.
