# Current handoff — 2026-11-27

M2 accepted when the user said "proceed." M3 homepage implemented and verified; awaiting milestone review before M4. User supplies final photographs and video separately. ASSETS.md remains canonical and unchanged.

## Implemented through M3

- All approved homepage editorial sections retain the reviewed M2 layout and 18 canonical asset placements. The 55-entry manifest remains entirely unready, with neutral placeholders and development-only IDs/filenames. No substitute imagery or video created, renamed, sourced or requested.
- Header's four links navigate to the corresponding homepage sections. Header, mobile menu and closing Find a stay CTAs navigate to the search. Mobile links close the dialog, restore scrolling and focus the destination; Escape returns focus to Menu. Transparent header becomes solid on scroll. Existing desktop/mobile navigation and focus styles remain.
- Stay search now has labelled date, duration and adult controls. It accepts arrival today through day 365, 1–30 nights and 1–2 adults. Validation is shared in `features/stay/stay-search.ts`, uses local calendar dates (not UTC strings), rejects impossible dates and recomputes bounds at submit. Input bounds refresh on browser focus. Fields initialize without server/client timezone mismatch.
- Valid search announces an illustrative selection summary and focuses/scrolls to the room heading below the fixed header. Invalid search focuses the first invalid field and presents linked errors with alerts. No availability checks, totals, inventory or booking is implied. No URL/persistent selection storage yet; M5 will implement inter-route transfer and refresh/direct-entry handling. Without JavaScript, a message links to the room section.
- Header and closing CTAs work; future room/public page links are noninteractive labels with visible Coming soon text and `data-pending-route` attributes. Footer informational destinations are also tracked visibly. No links to nonexistent routes. M4 replaces these labels and updates navigation as pages are implemented.
- `app/hero.tsx` always renders H01 as the poster/placeholder. `data/hero-media.ts` holds the exact final video path and false readiness flag. When delivered and enabled, `HeroVideo` supports muted inline looping playback, pause/play, reduced-motion poster-only behavior and error fallback. No video element or source request is rendered while unready; no undelivered poster URL is used. Motion preference is observed with a hydration-safe server snapshot. Playback failure leaves the poster visible. Contrast overlay and reserved control space preserve layout when media arrive.
- Homepage content stays server-rendered; only header, stay form and optional video interaction are client components. Styles remain colocated. No dependencies added. `pnpm test` uses Node's built-in runner and native TypeScript stripping (verified on installed Node 24).

## Verification

- Final `pnpm lint`, `pnpm test` (4 tests) and `pnpm build`: passed. Build includes TypeScript and static route generation.
- Tests cover inclusive arrival boundaries and adjacent invalid days, impossible/malformed dates, leap years and invalid/nonfinite/fractional guest/night counts. The same four tests also pass in America/Los_Angeles and Pacific/Kiritimati. Node emits a harmless module-type inference warning for the direct .ts test import; no package-wide module setting changed just to suppress it.
- Headless Chrome against final production build: empty date produces error and focuses arrival; day-365/30-night/two-adult selection succeeds and focuses the room heading at ~112px below the fixed header; tampered zero-night option is rejected and focused. One-adult/seven-night/today selection succeeds.
- Mobile menu Escape/focus/scroll-lock checks pass. Selecting Experiences closes menu, restores scrolling, updates hash and focuses section. Mobile Find a stay targets and focuses search. All rendered active internal links resolve to existing homepage anchors.
- All 18 media placements preserved in exact order. At 320, 390, 768, 1024 and 1440px: no horizontal overflow or collapsed frames; expected ratios and responsive room columns. No undefined CSS classes; correct desktop typography/dark sections.
- Zero requests to missing `/images/` or `/videos/` URLs; no image/video elements while media remain unready. Reduced-motion emulation retains H01 placeholder and no video. Desktop/mobile screenshots inspected.
- Video playback, actual autoplay policy, pause/play and delivered-image crops cannot be verified until the user provides final media. Keep readiness false until each original file exists. Perform those checks on delivery; no substitute fixtures requested or generated.
- Temporary browser script/screenshots live in OS temp, outside Git. Production preview running at http://localhost:3100. No push or deployment.

## Next after review

M4 only: implement rooms overview/details, dining menus, experiences, accessible gallery, about, contact/FAQ and demo policies. Follow each route's exact ASSETS.md placements and ratios; reuse manifest IDs/files. Extract shared typed room data when more than one page consumes it. Replace pending labels with actual route links as pages become available. Do not add ordering, boutique commerce, contact submission, real contact details or fabricated reviews.

M5 remains pending for category selection, discount pricing, validated URL transfer, review, always-successful simulated payment and illustrative confirmation. No personal/payment data, backend, dashboard or hotel operations. Stop for each milestone review.
