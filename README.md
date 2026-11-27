# GRAY MÜN

A fictional premium hotel portfolio concept built with Next.js App Router, React and TypeScript. No real bookings, payments or personal data collection.

## Development

Use the repository's pnpm version (`packageManager` in package.json).

```sh
pnpm install
pnpm dev
pnpm lint
pnpm test
pnpm build
pnpm start
```

The existing Geist font uses `next/font/google`; an uncached build needs access to Google Fonts. No browser font request is needed once built.

## Current milestone

M6 polish and verification complete; awaiting visual review before M7. All 16 approved routes exist, including the successful simulated purchase. Contrast, keyboard focus, responsive layouts, links and browser history have been checked. No real money, booking, personal fields, inventory or backend. Run `pnpm build` then `pnpm start --port 3100` to review locally at http://localhost:3100.

Shared editorial primitives/styles are in `components/editorial.*`; typed room content is in `data/rooms.ts`. Homepage, menu, gallery and FAQ code/styles are colocated with their consumers. Room detail routes share `app/rooms/room-detail.tsx`. The Turbopack CSS rule preserves original extensions so CSS Modules keep their scoped exports.

Nine date, pricing and query-validation tests use Node native TypeScript stripping (verified on Node 24). Shared purchase logic/UI lives in `features/stay/`. Validated URLs carry only arrival, nights, adults and category so refresh/direct entry work. Prices are calculated from fixed integer-cent room rates: 10% off for 7–13 nights or 15% for 14–30 nights. No guest records or persistent app storage; confirmation URLs reproduce a fictional presentation state, not a payment record.

The shared skip link focuses the visible main landmark without adding fragment history. Dining fragment navigation uses Next.js Link so cached routes restore correctly. Gallery and mobile dialogs close on history changes; scroll locks and focus are restored. Detailed checks and media-dependent limitations are recorded in `.planning/HANDOFF.md`.

## Visual assets

`.planning/ASSETS.md` is canonical. `data/assets.ts` contains its 55 unique photographs. `components/asset-image.tsx` reserves each source ratio and uses a neutral placeholder until `ready` is true. Development placeholders display the ID and filename; production placeholders remain neutral. No missing image URL is requested.

To deliver a photograph, put the original named WebP at `public` + its manifest URL, then set that entry's `ready` flag to true. Keep the existing ID, URL, alt text and source ratio. The component switches to Next.js Image with responsive sizes, a centered cover crop and unchanged layout. Callers choose display placement/crop through the container; only main heroes should receive priority. Reused assets share one entry and file.

Video readiness lives in `data/hero-media.ts`. After `/videos/executive-hero-loop.mp4` is delivered at its original path, enable its flag. The hero then supports muted inline looping playback, pause/play, a reduced-motion poster fallback and video-error fallback without layout changes. While unready, it creates no video element or request. Real playback and final media crops await delivery. Final photographs and video are provided by the user; do not generate or source substitutes.

Read `AGENTS.md` and `.planning/` before continuing. Complete and review one milestone at a time; do not push or deploy without authorization.
