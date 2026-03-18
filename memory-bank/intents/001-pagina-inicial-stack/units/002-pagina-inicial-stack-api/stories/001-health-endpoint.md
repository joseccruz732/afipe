---
id: 001-health-endpoint
unit: 002-pagina-inicial-stack-api
intent: 001-pagina-inicial-stack
status: draft
priority: should
created: 2026-03-18T14:12:39Z
assigned_bolt: null
implemented: false
---

# Story: 001-health-endpoint

## User Story

**As a** usuário (dev)
**I want** chamar `GET /health` no backend
**So that** eu valide que o NestJS está rodando e respondendo

## Acceptance Criteria

- [ ] **Given** o backend está rodando localmente, **When** eu faço `GET /health`, **Then** recebo HTTP 200.
- [ ] **Given** o endpoint respondeu, **When** eu inspeciono o payload, **Then** é JSON e contém pelo menos `{ "status": "ok" }`.
- [ ] **Given** estou em ambiente local, **When** eu chamo o endpoint sem autenticação, **Then** ele responde normalmente.

## Technical Notes

- Implementar controller simples (`HealthController`) e rota `GET /health`.
- Evitar dependências extras desnecessárias neste intent.

## Dependencies

### Requires
- None

### Enables
- (optional) Story futura de integração frontend → backend

## Edge Cases

| Scenario | Expected Behavior |
|----------|-------------------|
| Método diferente de GET | Retorna 404/405 conforme framework |

## Out of Scope

- Healthcheck com dependências externas (DB, cache).

