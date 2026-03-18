---
unit: 002-pagina-inicial-stack-api
intent: 001-pagina-inicial-stack
phase: inception
status: draft
created: 2026-03-18T14:12:39Z
updated: 2026-03-18T14:12:39Z
unit_type: backend
default_bolt_type: simple-construction-bolt
---

# Unit Brief: pagina-inicial-stack-api

## Purpose

Subir um backend NestJS mínimo e expor um endpoint de healthcheck para validar a stack de backend.

## Scope

### In Scope
- Criar/validar estrutura do NestJS para rodar localmente.
- Implementar `GET /health` retornando JSON com `status: "ok"`.

### Out of Scope
- Persistência (SQL Server/Prisma), autenticação, RBAC.
- Integrações externas.

---

## Assigned Requirements

| FR | Requirement | Priority |
|----|-------------|----------|
| FR-4 | Healthcheck básico no backend (opcional) | Should |

---

## Domain Concepts

### Key Entities
| Entity | Description | Attributes |
|--------|-------------|------------|
| HealthStatus | Estado do serviço | status |

### Key Operations
| Operation | Description | Inputs | Outputs |
|-----------|-------------|--------|---------|
| Healthcheck | Retornar status do serviço | N/A | `{ status: "ok" }` |

---

## Story Summary

| Metric | Count |
|--------|-------|
| Total Stories | 1 |
| Must Have | 0 |
| Should Have | 1 |
| Could Have | 0 |

### Stories

| Story ID | Title | Priority | Status |
|----------|-------|----------|--------|
| 001-health-endpoint | Criar endpoint `GET /health` | Should | Planned |

---

## Dependencies

### Depends On
| Unit | Reason |
|------|--------|
| None | - |

### Depended By
| Unit | Reason |
|------|--------|
| 001-pagina-inicial-stack-ui | (opcional) consumir health no futuro |

### External Dependencies
| System | Purpose | Risk |
|--------|---------|------|
| None | - | Low |

---

## Technical Context

### Suggested Technology
- NestJS + TypeScript

### Integration Points
| Integration | Type | Protocol |
|-------------|------|----------|
| Frontend Next.js (opcional) | API consumer | HTTP/JSON |

### Data Storage
| Data | Type | Volume | Retention |
|------|------|--------|-----------|
| None | N/A | N/A | N/A |

---

## Constraints

- Endpoint deve ser simples e sem autenticação para dev/local.

---

## Success Criteria

### Functional
- [ ] `GET /health` responde 200 com `{ status: "ok" }`.

### Non-Functional
- [ ] Backend inicia localmente sem crash.

### Quality
- [ ] Lint/format passam no projeto.

---

## Bolt Suggestions

| Bolt | Type | Stories | Objective |
|------|------|---------|-----------|
| 002-pagina-inicial-stack-api | simple | 001-health-endpoint | Implementar healthcheck |

