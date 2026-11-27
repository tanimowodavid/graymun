# GRAY MÜN

A fictional premium hotel portfolio concept built with Next.js App Router, React and TypeScript. No real bookings, payments or personal data collection.

## Development

Use the repository's pnpm version (`packageManager` in package.json).

```sh
pnpm install
pnpm dev
pnpm lint
pnpm build
pnpm start
```

The existing Geist font uses `next/font/google`; an uncached build needs access to Google Fonts. No browser font request is needed once built.

## Current milestone

M2 homepage layout preview: all approved editorial sections, responsive placeholder placements, room cards, static stay search layout and inactive page/CTA labels. The mockup awaits visual review before M3 interaction and route wiring. Public pages and demo purchase remain pending. Run `pnpm build` then `pnpm start --port 3100` to review locally at http://localhost:3100.

Homepage styles are colocated in `app/home.module.css`. The Turbopack CSS rule preserves original extensions so CSS Modules keep their scoped exports.

## Visual assets

`.planning/ASSETS.md` is canonical. `data/assets.ts` contains its 55 unique photographs. `components/asset-image.tsx` reserves each source ratio and uses a neutral placeholder until `ready` is true. Development placeholders display the ID and filename; production placeholders remain neutral. No missing image URL is requested.

To deliver a photograph, put the original named WebP at `public` + its manifest URL, then set that entry's `ready` flag to true. Keep the existing ID, URL, alt text and source ratio. The component switches to Next.js Image with responsive sizes, a centered cover crop and unchanged layout. Callers choose display placement/crop through the container; only main heroes should receive priority. Reused assets share one entry and file.

The future `/videos/executive-hero-loop.mp4` is not loaded. Video readiness, pause controls and reduced-motion poster handling belong to the later hero implementation. Final photographs and video are provided by the user; do not generate or source substitutes.

Read `AGENTS.md` and `.planning/` before continuing. Complete and review one milestone at a time; do not push or deploy without authorization.
