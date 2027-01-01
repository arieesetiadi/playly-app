# AGENTS.md

## Project
Playly is a sports event discovery and booking platform. This is a pnpm + Turborepo monorepo containing only a Next.js frontend and a NestJS backend, plus shared internal packages.

## Priorities
1. Correctness, security, performance, and testability.
2. Simple, maintainable, production-quality code.
3. Minimal token, tool, and runtime waste.
4. Minimal scope: implement only what is needed; avoid unrelated changes, verbose output, overengineering, speculative abstractions, and unnecessary dependencies.

## Core Stack
- Monorepo: pnpm + Turborepo
- Frontend: Next.js + React + TypeScript
- Backend: NestJS + TypeScript
- Database: PostgreSQL
- ORM: Prisma
- UI: Tailwind CSS + shadcn/ui
- Testing: established unit/integration tooling per app + Playwright for E2E

## Stack Policy
- Prefer popular, mature, stable, well-maintained industry-standard technologies and libraries.
- Follow the defined core stack and existing package versions; verify APIs against installed versions and official documentation when uncertain.
- Do not introduce, replace, or upgrade core technologies or major dependencies without approval.
- Use pnpm and Turborepo conventions; do not introduce other package managers or monorepo tooling.
- TypeScript strict mode throughout. Avoid `any`, unsafe casts, duplicated types, and suppressions; justify unavoidable exceptions.
- For supporting libraries, prefer existing dependencies; evaluate necessity, maturity, maintenance, security, and compatibility before adding new ones.
- Prefer shared packages for API contracts, DTOs, schemas, and genuinely cross-app utilities. Avoid sharing backend domain logic with the frontend or creating needless coupling.

## Architecture
- `apps/web`: Next.js UI and frontend orchestration, organised feature-first (`app/` routing only, product code in `features/<name>/`, shared UI in `components/`). See `apps/web/README.md`.
- `apps/api`: NestJS API, domain logic, authorization, and data access.
- Keep business rules and authoritative validation on the backend; never trust client-side checks.
- Keep modules cohesive and dependencies explicit. Avoid circular dependencies and unnecessary layers.
- Follow existing patterns unless they are demonstrably unsafe or poor quality.
- Use typed, documented API contracts and consistent error handling.
- Keep secrets and server-only code out of frontend bundles.

## Code Quality
- Match existing formatting, naming, and folder conventions; use automated tooling rather than manual style debates.
- Prefer readable, small, cohesive functions and components with clear responsibilities.
- Avoid duplication, premature abstraction, hidden side effects, and oversized files.
- Validate inputs at trust boundaries; handle expected failures explicitly.
- Use accessible, responsive, performant UI patterns. Avoid unnecessary client components, rendering work, network requests, and bundle weight.
- Optimize based on evidence; do not sacrifice correctness or readability for speculative performance gains.

## Security
- Apply least privilege, secure defaults, and defense in depth.
- Enforce authentication, authorization, ownership, and organization/tenant boundaries on the backend for every protected resource.
- Validate and normalize untrusted input; prevent injection, mass assignment, information leakage, and unsafe file handling.
- Protect secrets, tokens, sessions, and sensitive data; never log credentials or personal data unnecessarily.
- Use secure password handling, rate limits, and established security libraries/patterns where applicable.
- Treat payment callbacks, external integrations, and retried operations as untrusted; verify signatures and design idempotent handlers.
- Never weaken security controls to make tests or demos pass.

## Testing
- Test both frontend and backend thoroughly at the appropriate unit, integration, and E2E levels.
- Cover business rules, authorization, validation, error paths, concurrency-sensitive operations, and critical user flows.
- Use deterministic tests; avoid real external services unless explicitly required.
- Add or update tests with every meaningful behavior change.
- Do not mock the behavior being tested; mock only external boundaries.
- Do not claim completion while relevant tests, lint, type-check, or builds fail. Report unrelated pre-existing failures clearly.

## AI Agent Workflow
- Inspect relevant code, package scripts, conventions, and dependency versions before making changes. Do not guess APIs or invent project patterns.
- For non-trivial work, make a brief plan, then implement directly; avoid lengthy analysis or status messages.
- Prefer the smallest complete change. Do not refactor unrelated code or create files without a clear need.
- Use tools selectively; batch related inspections and commands. Avoid repeated reads, redundant searches, unnecessary generated artifacts, and excessive output.
- After changes, run the narrowest relevant checks, then broader checks when practical. Review the diff for correctness, security, regressions, and accidental changes.
- Fix issues introduced by the change. Ask only when a decision is genuinely blocking or a risky/irreversible action requires approval.
- Never silently discard user changes, alter secrets, run destructive commands, or perform broad dependency upgrades.

## Completion
- Deliver working, tested code—not just suggestions or scaffolding.
- Keep final responses extremely concise: summarize key changes and checks, mention important limitations or failures, and omit routine narration.
