---
id: 002-stack-info-section
unit: 001-pagina-inicial-stack-ui
intent: 001-pagina-inicial-stack
status: draft
priority: must
created: 2026-03-18T14:12:39Z
assigned_bolt: null
implemented: false
---

# Story: 002-stack-info-section

## User Story

**As a** usuário (dev)
**I want** ver na home uma seção com informações da stack e standards
**So that** eu confirme rapidamente as decisões do projeto e a aderência visual

## Acceptance Criteria

- [ ] **Given** a home foi carregada, **When** eu vejo a seção “Stack”, **Then** ela mostra “Frontend: Next.js” e “Backend: NestJS”.
- [ ] **Given** a seção “Stack” existe, **When** eu visualizo os cards/itens, **Then** há uso claro de componentes do shadcn/ui e classes Tailwind.
- [ ] **Given** a seção está presente, **When** eu navego por teclado, **Then** os elementos interativos (se houver) recebem foco visível.

## Technical Notes

- Preferir componentes shadcn/ui (`Card`, `Badge`, `Separator`) para compor a seção.
- Texto deve ser estático neste intent.

## Dependencies

### Requires
- 001-home-page

### Enables
- None

## Edge Cases

| Scenario | Expected Behavior |
|----------|-------------------|
| Conteúdo muito longo | Layout mantém legibilidade (quebras/spacing) |

## Out of Scope

- Buscar dados reais de versão/framework via API.

