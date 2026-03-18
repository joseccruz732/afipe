# Coding Standards

## Overview
Prefer strict, type-safe, consistently formatted code with a pragmatic test pyramid (unit/integration first, E2E for critical flows).

## Code Formatting

**Tool**: Prettier  
**Key Settings**:
- Indentation: 2 spaces
- Quotes: single (where supported)
- Trailing commas: as per Prettier defaults

**Enforcement**: on save (editor) and in CI

## Linting

**Tool**: ESLint  
**Base Config**: `@typescript-eslint` (recommended + strict)  
**Strictness**: strict

**Key Rules**:
- Prefer `unknown` over `any` - preserve type safety
- No unused vars/imports - keep code clean and avoid dead paths

## Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Variables | camelCase | `userId`, `isActive` |
| Functions | camelCase | `getUserById` |
| Classes | PascalCase | `UserService` |
| Types/Interfaces | PascalCase | `User`, `UserId` |
| Constants | UPPER_SNAKE | `MAX_RETRIES` |
| React components | PascalCase | `UserProfile` |
| React hooks | `use` + camelCase | `useAuth` |

**File Naming**:
- Components: PascalCase (e.g. `UserProfile.tsx`)
- Utilities: kebab-case (e.g. `date-utils.ts`)
- Tests: co-located, `*.test.ts` / `*.test.tsx`

## File Organization

**Pattern**: feature-based

**Structure**:
```text
src/
  app/               # Next.js App Router (if used)
  features/
    auth/
      components/
      server/
      api/
      types.ts
    ...
  shared/
    components/
    utils/
    server/
```

**Conventions**:
- Tests: co-located next to the code under test
- Types: co-located within feature folders (shared types in `shared/`)
- Index files: use sparingly; avoid deep barrel re-exports that hide dependencies

## Testing Strategy

**Framework**: Vitest  
**Coverage Target**: focus on critical paths and business rules (not a hard % initially)

**Test Types**:

| Type | Tool | When to Use |
|------|------|-------------|
| Unit | Vitest | Pure logic, domain rules, helpers |
| Integration | Vitest | DB/API boundaries via test doubles or test DB |
| E2E | Playwright | Critical user journeys |

**Conventions**:
- Test naming: “when X, then Y”
- Test structure: Arrange–Act–Assert
- Mock strategy: mock at boundaries (network, DB) rather than internal functions

## Error Handling

**Pattern**: throw typed errors at boundaries; validate inputs early; map to user-safe messages at the edge (API/UI)

**Custom Errors**: yes (domain/business errors should be explicit types)

**API Errors**: consistent JSON error shape (to be finalized in `api-conventions` if added)

## Logging

**Tool**: `console` in dev; production logger TBD  
**Format**: structured logging recommended for production

**Levels**:

| Level | Usage |
|-------|-------|
| error | failures needing attention |
| warn | unexpected but handled |
| info | significant events |
| debug | verbose dev-only diagnostics |

**Rules**:
- Always log: request errors (without secrets), major lifecycle events
- Never log: passwords, tokens, secrets, sensitive PII
