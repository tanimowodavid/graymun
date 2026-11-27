# Current handoff — 2026-11-27

M3 accepted when the user said "proceed." M4 public pages implemented and verified; awaiting milestone review before M5. User supplies final photographs and video separately. ASSETS.md remains canonical and unchanged. No media generated, sourced, renamed or requested.

## Implemented through M4

- Public routes: `/`, `/rooms`, `/rooms/essential`, `/rooms/executive`, `/rooms/signature`, `/dining`, `/experiences`, `/gallery`, `/about`, `/contact`, `/faq`, `/privacy`, `/terms`. All content pages are statically prerendered. Custom not-found page has an accessible main landmark and working home/rooms links.
- Rooms: three categories, source-ratio hero/gallery imagery, amenities, sizes, USD rates, breakfast and adult limits. Overview has three cards and a keyboard-scrollable comparison table. Room routes are explicit static pages consuming one shared RoomDetail component; unknown categories return HTTP 404. This avoids dynamic fallback streaming and preserves the installed cacheComponents configuration.
- Shared typed `data/rooms.ts` supplies homepage and room pages. RoomSlug is a closed union; room sizes/counts/rates and jacuzzi differences match PROJECT.md. `data/format-price.ts` formats integer cents consistently. No inventory or live availability introduced.
- Dining: restaurant/café/kitchen features plus 17 illustrative dishes in seven categories, aligned with F01–F17; typed integer-cent USD prices in colocated `app/dining/menu.ts`. Category anchors, breakfast-inclusion explanation and no-ordering disclosure. No ordering controls.
- Experiences: pool, fitness, physical boutique, housekeeping, laundry/ironing and complimentary parking, using all nine canonical images. Secondary images remain their specified ratios. Service descriptions are informational; no service requests, shopping catalogue or commerce.
- Gallery: all 31 canonical reused images, with All/Architecture/Rooms/Dining/Facilities/People filters and live result counts. Categories derive from content (chef, reception, housekeeping and team under People). Responsive masonry uses original manifest entries for both tiles and full-screen viewer. Native modal dialog supports previous/next buttons, left/right keys, wrapping within the active filter, Escape, focus return and background scroll locking. Captions/descriptions are outside images. Viewer preserves source ratios within the viewport.
- About: all five prescribed assets with architecture, philosophy and staff content. Contact: A01 beside informational support and FAQ links, without real contact claims or submission. FAQ: ten native keyboard-accessible details/summary accordions. Privacy/terms: text-only, accurate current demo disclosures rather than invented real hotel policies.
- Header now links to the actual Rooms/Dining/Experiences/Gallery pages and marks the current section, including room details. Homepage editorial links and footer destinations are active. Find a stay still targets the existing homepage search, because M5 purchase routes do not exist yet. No pending public-page labels or broken route links remain.
- Shared editorial primitives/styles live in `components/editorial.*`; route-specific content and gallery/menu/FAQ styles are colocated. No dependencies added. The 55-entry image manifest stays entirely unready; all placeholders and readiness delivery rules remain intact.

## Verification

- Final `pnpm lint`, `pnpm test` (four existing date/count tests), and `pnpm build`: passed. Build completed TypeScript and static generation for all content routes. Native Node test import still emits the previously documented harmless module-type inference warning.
- HTTP checks: all 13 public routes return 200; `/rooms/unknown` returns 404. Every active internal link and hash target resolves to an implemented page/anchor.
- Asset contract checked against ASSETS.md, not against duplicated test data: all 107 placements across the 13 public routes match the specified IDs and multiplicities (including the two A02 homepage placements). M5's nine conditional/selection placements are not implemented yet.
- Headless Chrome: all 13 routes checked at 1440, 768, 390 and 320px. No horizontal page overflow, collapsed image frames, undefined CSS classes or incorrect source ratios. Comparison-table overflow is confined to its labelled scroll region. No browser runtime exceptions.
- Gallery filters: All 31, Architecture 3, Rooms 13, Dining 6, Facilities 5, People 4. Viewer opens with contained focus and locked scrolling; arrow keys advance/return within the filter; Escape closes, restores scrolling and returns focus to the original tile. Mobile viewer fits the viewport and preserves a tested 3:2 frame ratio.
- Mobile cross-page navigation from gallery to rooms closes the menu, restores scrolling and marks Rooms current. FAQ summary opens via Enter. All active links were crawled from the rendered HTML.
- No requests to undelivered `/images/` or `/videos/` URLs on any tested page or gallery interaction. No substitute photographs/video created for verification. Delivered-image crops and actual hero video playback still require the final user-supplied files.
- Desktop screenshots of rooms, room details, dining, gallery, about and mobile viewer inspected. Temporary browser script/screenshots are in OS temp, not Git. Broader accessibility/performance review remains M6.
- Production preview is running at http://localhost:3100. No push or deployment performed.

## Next after review: M5 only

Implement `/stay`, `/checkout`, `/checkout/confirmation` with validated URL selection transfer, category choices, integer-cent pricing and the approved discount tiers: 10% for 7–13 nights, 15% for 14–30 (not cumulative). Reuse typed room data and date helpers. All valid simulated payment actions succeed, with duplicate-click protection; no names, contact, identity or card fields. No inventory/backend/persistence or hotel operations.

Use R01/R02/R03 on stay choices; checkout and confirmation display only the selected category's canonical image. Confirmation must identify illustrative room/PIN/card information and end the guest journey. Update existing homepage search/CTAs and privacy disclosure when selections move to URL parameters; current form selections are temporary page state only. Update FAQ with the implemented pricing model where useful. Test refresh/direct navigation and invalid parameters.

Keep final media readiness false until original files exist; delivery changes flags, not page layouts. Review each milestone before continuing.
