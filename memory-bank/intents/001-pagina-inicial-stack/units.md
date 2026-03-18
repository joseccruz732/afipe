---
intent: 001-pagina-inicial-stack
phase: inception
status: units-decomposed
updated: 2026-03-18T14:12:39Z
---

# Pagina Inicial Stack - Unit Decomposition

## Units Overview

Este intent decompondo em 2 unidades:

### Unit 1: pagina-inicial-stack-ui

**Description**: Frontend Next.js (rota `/`) e UI mínima para validar standards (Tailwind + shadcn/ui).

**Stories**:
- Story-1: Home page `/` com layout e conteúdo base
- Story-2: Seção “stack/standards” na home

**Deliverables**:
- Página inicial e componentes UI necessários

**Dependencies**:
- Depends on: (nenhuma para este intent)
- Depended by: (futuras features)

**Estimated Complexity**: S

### Unit 2: pagina-inicial-stack-api

**Description**: Backend NestJS mínimo com endpoint de healthcheck para validar subida do serviço.

**Stories**:
- Story-1: Endpoint `GET /health` retornando status ok

**Deliverables**:
- API mínima com healthcheck

**Dependencies**:
- Depends on: (nenhuma)
- Depended by: `pagina-inicial-stack-ui` (somente se decidir consumir health no futuro)

**Estimated Complexity**: S

## Unit Dependency Graph

```text
[pagina-inicial-stack-api] ──(optional)──> [pagina-inicial-stack-ui]
```

## Execution Order

1. Unit 1: `001-pagina-inicial-stack-ui`
2. Unit 2: `002-pagina-inicial-stack-api`

