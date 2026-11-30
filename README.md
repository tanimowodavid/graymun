# GRAY MÜN

A fictional premium hotel portfolio concept built with Next.js App Router, React and TypeScript. No real bookings, payments or personal data collection.

**Stay on your terms.** Sixteen routes combine an architectural editorial site with a short demonstration: choose dates and a room, review the total, simulate payment, and view an explicitly fictional confirmation.

Implementation and local verification are complete. All fifty-five specified photographs are integrated: forty-one supplied by the owner and fourteen generated with explicit authorization using the supplied images as references. The supplied hero video is enabled; an authorized deployment remains pending. See the [case study](docs/CASE_STUDY.md), [deployment guide](docs/DEPLOYMENT.md) and [verification handoff](.planning/HANDOFF.md).

## Development

Use Node.js 24.x and pnpm 10.18.1, declared in `package.json`. Local verification used Node 24.22.2. Install that pnpm version through your normal package-manager setup; if Corepack is available, `corepack enable` enables its package-manager shims.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. For verification and a production preview:

```sh
pnpm lint
pnpm test
pnpm build
pnpm start --port 3100
```

The existing Geist font uses `next/font/google`; an uncached build needs access to Google Fonts. No browser font request is needed once built.

Geist is licensed under SIL Open Font License 1.1, permitting commercial website use without a paid font license. Its copyright and full license are retained in [public/licenses/geist-OFL.txt](public/licenses/geist-OFL.txt). Arial is a system fallback only; no Arial font files are bundled.

## Experience

| Routes | Purpose |
|---|---|
| `/` | Editorial homepage, stay search and arrival concept |
| `/rooms`, `/rooms/essential`, `/rooms/executive`, `/rooms/signature` | Room details and comparison |
| `/dining`, `/experiences` | Sample menus and physical facilities |
| `/gallery`, `/about` | Filterable photography layout and brand story |
| `/contact`, `/faq`, `/privacy`, `/terms` | Informational support and accurate demo disclosures |
| `/stay`, `/checkout`, `/checkout/confirmation` | Validated room selection, simulated payment and confirmation |

Choose an arrival from today through 365 days ahead, 1–30 nights and 1–2 adults. Base nightly rates are $180 Essential, $280 Executive and $450 Signature. Breakfast, taxes and fees are included. Seven to thirteen nights receive 10% off; fourteen to thirty receive 15% off. The confirmation ends the journey with sample access details and a return link.

There is no live availability, personal/card form, actual charge, email, guest record, dashboard or service ordering. A valid confirmation URL reproduces an illustration, not proof of a transaction. Invalid or expired selections offer a way back to selection.

## Implementation and checks

Shared editorial primitives/styles are in `components/editorial.*`; typed room content is in `data/rooms.ts`. Homepage, menu, gallery and FAQ code/styles are colocated with their consumers. Room detail routes share `app/rooms/room-detail.tsx`. The Turbopack CSS rule preserves original extensions so CSS Modules keep their scoped exports.

Nine date, pricing and query-validation tests use Node native TypeScript stripping (verified on Node 24). Shared purchase logic/UI lives in `features/stay/`. Validated URLs carry only arrival, nights, adults and category so refresh/direct entry work. Prices are calculated from fixed integer-cent room rates: 10% off for 7–13 nights or 15% for 14–30 nights. No guest records or persistent app storage; confirmation URLs reproduce a fictional presentation state, not a payment record.

The shared skip link focuses the visible main landmark without adding fragment history. Dining fragment navigation uses Next.js Link so cached routes restore correctly. Gallery and mobile dialogs close on history changes; scroll locks and focus are restored. Detailed checks and media-dependent limitations are recorded in `.planning/HANDOFF.md`.

## Visual assets

`.planning/ASSETS.md` is canonical. `data/assets.ts` contains its 55 unique photographs. `components/asset-image.tsx` reserves each source ratio and uses a neutral placeholder until `ready` is true. Development placeholders display the ID and filename; production placeholders remain neutral. No missing image URL is requested.

To deliver a photograph, put the original named WebP at `public` + its manifest URL, then set that entry's `ready` flag to true. Keep the existing ID, URL, alt text and source ratio. The component switches to Next.js Image with responsive sizes, a centered cover crop and unchanged layout. Callers choose display placement/crop through the container; only main heroes should receive priority. Reused assets share one entry and file.

The first delivery contains 41 photographs, enabled in the manifest and encoded as WebP under their original filenames. With the owner's explicit authorization, the remaining 14 photographs were generated to match those references and saved at their canonical paths. All supplied images remain unchanged. [Generation prompts and references](docs/IMAGE_GENERATION.md) document the additions. Display frames retain the canonical ratios with centered cover crops.

Video readiness lives in `data/hero-media.ts`. The supplied MP4 is enabled at `/videos/executive-hero-loop.mp4`: 1280×720, approximately ten seconds and 4.2 MB. The original upload is preserved; the canonical copy is byte-identical. Muted inline autoplay, pause/play, looping, reduced-motion poster behavior and error fallback were verified in Chrome without component or layout changes. The forward camera movement visibly resets at the loop boundary. The image-generation approval covers only the 14 previously missing photographs; do not replace supplied assets or source substitutes.

Read `AGENTS.md` and `.planning/` before continuing. Complete and review one milestone at a time; do not push or deploy without authorization.

## Deployment status

M7 documentation and local deployment preparation are ready for review. [Deployment settings and smoke checks](docs/DEPLOYMENT.md) cover the proposed Vercel preview. No hosted URL has been created or verified in this session, and repository publication has not been authorized. The local preview is http://localhost:3100 when the production server is running.
