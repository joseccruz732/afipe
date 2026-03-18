# Decision Index

This file tracks notable architecture and tooling decisions made during AI-DLC execution.

## Decisions

- 2026-03-18T13:35:47Z — Initialized AI-DLC memory bank and baseline standards (TypeScript + Next.js, SQL Server + Prisma, pnpm, ESLint/Prettier, Vitest/Playwright).
- 2026-03-18T13:48:25Z — Defined UX/UI standards (shadcn/ui + Tailwind, WCAG 2.1 AA, desktop-first responsiveness).
- 2026-03-18T13:50:00Z — Standardized icon library as Lucide (`lucide-react`).
- 2026-03-18T14:02:22Z — Split application frameworks: Next.js for frontend and NestJS for backend (both TypeScript) to keep UI and API concerns decoupled.
- 2026-03-18T14:43:23Z — Next.js app scaffolded under `apps/web` (repo root reserved for AI-DLC memory-bank and tooling).
