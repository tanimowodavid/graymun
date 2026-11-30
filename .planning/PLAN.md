# Approved implementation plan

Planning completed following the user's scope correction and authorization to update documentation. Work sequentially; review each milestone before proceeding. No operational hotel features.

## M1 — Foundation
Inspect repository and git status; establish tokens, typography, layouts, shared buttons and accessible navigation primitives. Acceptance: responsive shell, consistent brand, relevant checks pass. Do not scaffold unused systems.

## M2 — Visual direction and assets
Establish homepage mockup for review using ASSETS.md placements and neutral placeholders. The user supplies final photographs, architectural references and video separately; do not generate substitutes, use stock photographs, rename assets or request missing files. Complete and verify the typed asset manifest and poster fallback. Acceptance: approved visual direction and media sizing; delivered imagery is checked when available. Do not block work on undelivered assets; show IDs and filenames in development placeholders. Preserve component structure and layouts when readiness flags are enabled.

2026-11-30 media exception: the user explicitly authorized generating only the 14 missing photographs using their supplied images as references (D15). Preserve all 41 supplied files and the canonical paths, placements and layouts. Video remains separately supplied.

## M3 — Homepage
Build all approved editorial sections, responsive nav, hero, stay search, footer and CTAs. Acceptance: desktop/mobile review, readable copy, reduced-motion behavior, functional links to implemented routes or clearly tracked pending routes.

## M4 — Public pages
Implement room overview/details, dining menus, experiences, gallery, about, contact/FAQ and demo policies. Acceptance: complete content, gallery keyboard support, no transactional service features, no fake reviews or real contact claims.

## M5 — Demo purchase
Implement validated date/duration/occupancy/category selection, transparent pricing, review, explicit simulated payment and confirmation. Acceptance: valid payment always succeeds, invalid selections handled, discounts correct, no personal/payment data, clear demo disclosure, illustrative PIN/card explanation, journey ends at confirmation.

## M6 — Polish and verification
Review responsive layouts, accessibility, performance, content consistency and broken links. Test discount thresholds, invalid dates and counts, checkout and refresh/direct navigation. Run available lint/type/test/build checks; document actual results and limitations. Acceptance: no known blocking defects; visual review approved.

## M7 — Deployment and portfolio
Prepare Vercel deployment and README/case study explaining design choices and scope. Acceptance: deploy only with user authorization; verify deployed experience if available, no real hotel claims. Public repository only after user approval. Never push without permission.

At every milestone: update TASKS and HANDOFF, review diff, make coherent single-line Conventional Commit where authorized, report checks and wait for review.
