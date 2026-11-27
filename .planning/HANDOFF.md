# Current handoff — 2026-11-27

M1 accepted when the user said "alright keep going." M2 homepage mockup implemented and verified; awaiting user visual review before M3. Final photographs, architectural references and video are supplied separately by the user. ASSETS.md remains canonical and unchanged.

## Implemented through M2

- M1: monochrome tokens, existing optimized Geist sans, responsive shell, focus styles, shared button link, transparent/solid-on-scroll header, native full-screen mobile dialog and fictional portfolio footer.
- M2: `/` is now a full responsive layout mockup, not a completed interactive homepage. Hero, stay search layout, philosophy, three room cards, arrival concept, restaurant/café, asymmetric pool/fitness/boutique, staff, five gallery previews and closing CTA are present. Footer includes inactive informational page labels.
- All 18 homepage media placements use the canonical IDs, including A02 reused in both gallery and closing background. Three room cards use 4:3, editorial imagery uses its specified 3:2 or 4:3 ratio, gallery exterior uses 16:9. H01 fills the 80svh hero; A02 closing backdrop uses centered responsive cover. No photographs or video created, renamed, sourced or requested.
- The 55-entry typed manifest and shared AssetImage render neutral placeholders until delivered files are marked ready. Development-only IDs/filenames remain supported. Responsive sizes are set per placement, only H01 is prioritized, and other images remain lazy. Replacing media requires only the original file at public + URL and its readiness flag; component/layout changes are unnecessary.
- Homepage styles are colocated in `app/home.module.css`; preview content stays in the server-rendered `app/page.tsx`. Nightly prices are stored as integer cents and displayed as USD. No dependency added.
- Removed the starter Turbopack rule's `as: "*.css"`: it renamed `.module.css` output to global CSS and caused undefined module class names. Keeping the original extension restores scoped CSS exports while retaining the installed Tailwind loader.

## Review focus

- Alternating light/dark rhythm, heading scale and whitespace.
- Desktop three-card room layout versus single-column mobile layout.
- Staggered restaurant/café and asymmetric facilities; captions outside image frames.
- Gallery composition, hero headline placement and closing CTA.
- Media are neutral on purpose: visual realism and final crop quality cannot be assessed before delivery. No architectural imagery approval is claimed.

## Verification

- Final `pnpm lint` and `pnpm build`: passed; build includes TypeScript and static route generation. No separate test script exists.
- Headless Chrome against final production build: no undefined CSS classes, correct dark room section, desktop heading scale and three room columns. At 320, 390, 768, 1024 and 1440px: no horizontal overflow, no collapsed image frames, correct source ratios for all non-background placements; room cards correctly stack through 768px and use three columns above.
- Exact rendered asset sequence checked: H01, H02, R01, R02, R03, H03, D01, D02, E01, E02, E03, A01, A02, EX02, E04, F07, A04, A02.
- No image elements or requests to missing `/images/` or `/videos/` paths. Mobile dialog opens, traps focus natively, locks scrolling, closes with Escape and restores trigger focus/scrolling. Header becomes solid on scroll.
- Desktop and mobile screenshots inspected after correcting the CSS loader issue. Temporary browser scripts/screenshots are in the OS temp directory, not the repository. Broader accessibility/device audit remains M6.
- Local production preview started at http://localhost:3100 for review. Restart with `pnpm start --port 3100` after a build if needed. No push or deployment performed.

## Next after visual review

M3: turn the reviewed mockup into the homepage, implement stay search controls and valid in-page navigation/CTA destinations without linking to unimplemented routes. Introduce readiness-gated hero video behavior, pause control and reduced-motion poster fallback; no video URL request while undelivered. Move reusable room data into shared typed content when consumed by multiple routes. M4 public pages and M5 validated pricing, checkout and confirmation remain pending.

Stay search here is static text, not a form; all future route links and purchase actions are explicitly inactive. No availability claims, personal data, real transactions, dashboard, backend or hotel operations. Do not start the next milestone without review.
