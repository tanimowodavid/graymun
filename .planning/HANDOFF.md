# Current handoff — 2026-11-27

M1 foundation implemented and verified; awaiting user milestone review. Do not begin M2 until that review. The user authorized continuing approved milestones, with ASSETS.md as the canonical visual specification and user-supplied final photographs/video.

## Repository evidence

Started from a clean Next.js starter. Installed: Next 16.4.6, React/React DOM 19.3.0, TypeScript 5.x, Tailwind 4.3.3, pnpm 10.18.1. Available scripts: dev, lint, build, start. No existing test suite or browser automation dependency. No dependencies added.

## Implemented

- Monochrome tokens, responsive spacing/type, optimized existing Geist sans, sharp buttons and link primitive.
- Root metadata, skip link, semantic shell, fictional concept footer and limited foundation preview at `/` (not the M3 homepage).
- Transparent header over the preview, solid on scroll; full-screen native dialog menu with modal focus containment, Escape, explicit focus return, scroll locking and desktop resize cleanup. Navigation and stay CTA are pending, non-link labels until their routes exist. Non-home header uses a readable solid surface.
- `data/assets.ts`: all 55 unique ASSETS.md IDs, original URLs, source ratios, alt text and false readiness flags. A02 is listed twice in the homepage specification but uses one shared entry. Verified all 116 specification placements including repeats.
- `components/asset-image.tsx`: neutral monochrome placeholder, development-only ID/filename, no requests for missing media. Readiness switches to Next.js Image with fill, required responsive sizes, centered cover crop, default lazy loading and optional main-hero priority. Hero preview reserves ~80svh with the H01 container; no video is requested. Delivered files go at public + URL; enable readiness without component/layout changes.
- README describes operation, readiness and delivery. PLAN/DECISIONS reflect the user's asset instruction; ASSETS.md itself unchanged.

## Verification

- `pnpm lint`: passed after replacing a footer anchor with Next Link.
- `pnpm exec tsc --noEmit`: passed; final production build also completed TypeScript successfully.
- `pnpm build`: passed, including final changes. First sandbox run could not reach Google Fonts; authorized network-enabled retry succeeded. Subsequent build passed with the font cached. Uncached builds need font network access.
- One-off manifest comparison: all 116 placements match the 55 unique IDs, URLs, ratios, alt texts and false readiness flags.
- Headless Chrome against final production build: desktop 1440×1000 and mobile 390×844 have no horizontal overflow; desktop hero is 800px tall. Mobile dialog opens, contains focus, locks background scrolling, closes with Escape, restores scrolling and returns trigger focus. Solid header appears on scroll. Zero image elements or requests to missing `/images/` or `/videos/` URLs.
- Desktop/mobile screenshots inspected. Temporary browser verification script/screenshots live outside the repository in the OS temp directory. No committed generated test/build output. Broader device/accessibility audit remains M6.

## Next after review

M2: homepage mockup and visual direction review using the canonical page-by-page asset placements, source ratios and responsive placeholders. Manifest groundwork exists; no image generation, stock sourcing, asset renaming or missing-file requests. User supplies final media separately. Video pause and reduced-motion poster behavior still belong to the later hero implementation. M3 full homepage, M4 public routes and M5 purchase are pending.

Scope remains Next.js only, local typed content, no personal data or real transactions, no dashboard, inventory or hotel operations. No push or deployment performed.
