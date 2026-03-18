---
id: 002-pagina-inicial-stack-api
unit: 002-pagina-inicial-stack-api
intent: 001-pagina-inicial-stack
type: simple-construction-bolt
status: planned
stories:
  - 001-health-endpoint
created: 2026-03-18T14:12:39Z
started: null
completed: null
current_stage: null
stages_completed: []

requires_bolts: []
enables_bolts: []
requires_units: []
blocks: false

complexity:
  avg_complexity: 1
  avg_uncertainty: 1
  max_dependencies: 1
  testing_scope: 2
---

# Bolt: 002-pagina-inicial-stack-api

## Overview

Subir o NestJS e expor `GET /health` retornando status ok.

## Objective

Validar que o backend está configurado e respondendo localmente, com um endpoint simples e sem autenticação.

## Stories Included

- **001-health-endpoint**: Criar endpoint `GET /health` (Should)

## Bolt Type

**Type**: Simple Construction Bolt  
**Definition**: `.specsmd/aidlc/templates/construction/bolt-types/simple-construction-bolt.md`

## Stages

- [ ] **1. Plan**: Pending → implementation-plan.md
- [ ] **2. Implement**: Pending → Source code + implementation-walkthrough.md
- [ ] **3. Test**: Pending → Tests + test-walkthrough.md

## Dependencies

### Requires
- None

### Enables
- None

## Success Criteria

- [ ] `GET /health` responde 200 com `{ "status": "ok" }`
- [ ] Lint e testes passando

