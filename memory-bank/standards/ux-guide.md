# UX Guide

## Overview
Padrões de UI/UX para manter consistência visual, acessibilidade e velocidade de desenvolvimento no frontend (Next.js).

## Design System / Component Library
**Base**: shadcn/ui (Radix UI) + Tailwind CSS

**Diretrizes**:
- Preferir componentes do shadcn/ui como “fonte de verdade” (customização via tokens/classes).
- Evitar múltiplas bibliotecas de UI concorrendo (ex.: não misturar com MUI/Antd no mesmo produto).
- Componentes compartilhados devem viver em uma área única (ex.: `src/shared/components/`), e componentes específicos em `src/features/<feature>/components/`.

## Styling Approach
**Estilos**: Tailwind CSS

**Diretrizes**:
- Usar tokens de design (cores/spacing/typography) via theme/config do Tailwind.
- Evitar estilos inline arbitrários quando existir classe utilitária equivalente.
- Criar componentes utilitários/reutilizáveis quando classes ficarem longas ou repetitivas.

## Acessibilidade
**Padrão alvo**: WCAG 2.1 AA

**Regras mínimas**:
- Todo input/controle deve ter label (visível ou `aria-label` quando aplicável).
- Navegação por teclado deve funcionar em fluxos críticos.
- Contraste adequado (evitar texto “cinza claro” em fundo claro).
- Estados de foco sempre visíveis.
- Componentes interativos devem usar semântica correta (ex.: `button` para ação, não `div`).

## Responsividade
**Estratégia**: Desktop-first

**Diretrizes**:
- Definir breakpoints e comportamento esperado por layout (ex.: desktop → tablet → mobile).
- Priorizar degradação elegante: esconder/colapsar blocos não essenciais em telas menores.
- Testar páginas principais em pelo menos 3 larguras (desktop, tablet, mobile).

## Padrões de UX (comportamento)
- **Loading**: usar skeletons para telas de listagem/detalhe; spinners apenas para ações pequenas.
- **Empty states**: sempre mostrar instrução clara de “o que fazer agora”.
- **Erros**: mensagens curtas para o usuário + detalhe técnico somente em logs.
- **Formulários**: validação inline quando possível; erros no campo + resumo no topo em formulários longos.
- **Feedback**: ações bem-sucedidas devem ter feedback (toast/snackbar) quando não houver mudança visual óbvia.

## Convenções de componentes
- Botões primários: 1 por tela/área principal (evitar múltiplos “primários” competindo).
- Tamanhos: padronizar `sm/md/lg` para botões, inputs e espaçamento.
- Ícones: padrão único com **Lucide** (`lucide-react`).
