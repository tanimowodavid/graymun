# Agent instructions

## Before working
Read `.planning/README.md`, `PROJECT.md`, `BRAND.md`, `REQUIREMENTS.md`, `DECISIONS.md`, `ARCHITECTURE.md`, `PLAN.md`, `TASKS.md`, and `HANDOFF.md` within `.planning/` (AGENTS.md is at the root). Read ASSETS.md when working with imagery. Inspect the repository and git status. Do not assume documentation proves implementation exists.

## Engineering standards
- Prefer simple, readable, maintainable code over clever abstractions. Follow existing Next.js conventions and installed versions.
- Use colocation: keep feature-specific components, styles, hooks, types and tests close to their consumers. Extract shared code only when genuinely useful.
- Use descriptive names, small focused functions and explicit boundaries. Avoid unnecessary dependencies and premature abstraction.
- Write useful comments explaining intent, constraints and non-obvious decisions; avoid comments that merely restate code.
- Preserve accessibility, responsive behavior, image performance and type safety. Never expose secrets or collect real payment or identity data in the demo.
- Do not invent requirements, silently change approved decisions or implement unapproved scope. Ask when a material decision is unresolved.

## Workflow
1. Read project context and inspect the working tree.
2. Select an approved task; mark it active in TASKS.md.
3. Implement a coherent chunk of work. Run relevant checks using available package scripts; report checks not run or failures.
4. Update TASKS.md, HANDOFF.md and any affected documentation. Record new approved decisions in DECISIONS.md.
5. Review the diff and commit coherent, verified progress using a single-line Conventional Commit, e.g. `feat: add room selection`, `fix: correct stay date validation`, `docs: update project handoff`. Do not commit unrelated user changes, secrets or generated build output. Do not push unless requested.

## Scope and execution gate
Planning is complete and PLAN.md contains the implementation sequence. Begin implementation only when the user authorizes it. Complete one milestone at a time and wait for review. The latest scope in REQUIREMENTS.md supersedes earlier proposals: Next.js-only marketing site, demo purchase always succeeds for valid selections, no personal data or real transactions, no guest dashboard or hotel operations. Do not add infrastructure or operational features without explicit approval.
