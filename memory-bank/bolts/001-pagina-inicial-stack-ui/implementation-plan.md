---
stage: plan
bolt: 001-pagina-inicial-stack-ui
created: 2026-03-18T14:27:54Z
---

## Implementation Plan: pagina-inicial-stack-ui

### Objective
Implementar a Home (`/`) no Next.js com UI mínima e consistente (Tailwind + shadcn/ui), exibindo título/descrição do projeto e uma seção “Stack” com “Frontend: Next.js” e “Backend: NestJS”.

### Deliverables
- Página `/` renderizando com layout básico, sem erros no console
- Seção “Stack” usando componentes do shadcn/ui (ex.: `Card`, `Badge`, `Separator`)
- Conteúdo estático (sem chamadas ao backend)

### Dependencies
- `shadcn/ui` + Tailwind configurados no projeto (se ainda não estiverem, a implementação vai começar por adicionar/configurar o mínimo)
- `lucide-react` (padrão do projeto) se precisarmos de ícones (opcional)

### Technical Approach
1 - Verificar se o projeto está usando App Router (`app/`) ou Pages Router (`pages/`) e implementar a rota `/` no padrão existente.
2 - Criar layout simples com container central, título e descrição.
3 - Implementar a seção “Stack” com cards e badges (shadcn/ui) e classes Tailwind para espaçamento/typography.
4 - Garantir acessibilidade mínima: semântica correta e foco visível para elementos interativos (se houver).

### Acceptance Criteria
- [ ] A rota `/` renderiza sem erros no console.
- [ ] A página exibe um título e uma breve descrição do objetivo do projeto.
- [ ] A seção “Stack” mostra “Frontend: Next.js” e “Backend: NestJS”.
- [ ] Há uso claro de componentes do shadcn/ui + Tailwind na página.
- [ ] Navegação por teclado mantém foco visível em elementos interativos (se houver).

