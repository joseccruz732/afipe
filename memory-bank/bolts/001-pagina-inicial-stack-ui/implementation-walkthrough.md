---
stage: implement
bolt: 001-pagina-inicial-stack-ui
created: 2026-03-18T14:43:23Z
---

## Implementation Walkthrough: pagina-inicial-stack-ui

### Summary

Foi criado o app Next.js em `apps/web` (pnpm), inicializado shadcn/ui (Tailwind v4) e implementada a rota `/` com hero textual e seção “Stack” usando Card, Badge, Separator e Button, alinhada às stories do bolt.

### Structure Overview

Frontend fica em `apps/web` para não conflitar com `.specsmd/` e `memory-bank/` na raiz. A home usa App Router; a seção de stack está em feature folder `src/features/stack-smoke/components/` conforme padrão feature-based.

### Completed Work

- [x] `apps/web/package.json` — app Next.js, scripts dev/build/lint
- [x] `apps/web/src/app/page.tsx` — home com título, descrição e import da seção Stack
- [x] `apps/web/src/app/layout.tsx` — metadata e `lang="pt-BR"`
- [x] `apps/web/src/features/stack-smoke/components/StackSection.tsx` — seção Stack (shadcn + botão com foco visível)
- [x] `apps/web/src/components/ui/*` — Button, Card, Badge, Separator (shadcn)
- [x] `apps/web/src/lib/utils.ts` — utilitário `cn` (shadcn)
- [x] `apps/web/components.json` — configuração shadcn

### Key Decisions

- **App em `apps/web`**: create-next-app na raiz falha por pastas existentes; monorepo leve com um pacote web.
- **Client na StackSection**: Button com scroll suave exige client component; página principal permanece server-friendly.

### Deviations from Plan

- Nenhuma relevante; escopo mantido em conteúdo estático sem chamada ao backend.

### Dependencies Added

- [x] Next.js, React, Tailwind v4, ESLint (template oficial)
- [x] shadcn/ui stack (class-variance-authority, tailwind-merge, radix/base-ui conforme registry)

### Developer Notes

- Rodar a UI: `cd apps/web && pnpm dev` e abrir `/`.
