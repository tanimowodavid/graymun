# Deployment preparation

Status: local preparation only, 2026-11-27. No Vercel project has been created or linked by this work, no deployment performed, and no hosted URL verified. Deployment and repository publication require explicit user authorization under [AGENTS.md](../AGENTS.md) and [PLAN.md](../.planning/PLAN.md).

## Proposed Vercel settings

This is a single Next.js application at the repository root. Use the Next.js preset and its managed output handling; no static export, custom routing, extra service or `vercel.json` is needed for this implementation. Vercel documents automatic Next.js configuration in [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs).

| Setting | Proposed value |
|---|---|
| Framework preset | Next.js |
| Root directory | Repository root (`.`) |
| Node.js | 24.x, matching `package.json` engines |
| Package manager | pnpm 10.18.1, matching `packageManager` |
| Install command | `pnpm install --frozen-lockfile` |
| Build command | `pnpm build` |
| Output directory | Next.js preset default; leave override off |
| Application environment variables | None |
| Build-tool environment variable | `ENABLE_EXPERIMENTAL_COREPACK=1` to use the pinned pnpm version |

Node 24.x is a supported deployment major, and `engines.node` selects it without following a newer platform default. See [Vercel Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions). Corepack reads the existing `packageManager` pin when enabled; see [Corepack build setup](https://vercel.com/docs/builds/configure-a-build#corepack) and [package-manager detection](https://vercel.com/docs/package-managers). These settings were checked against official documentation on 2026-11-27; the hosted build still needs verification.

No application secrets, database, payment account, analytics or external image host is required. Keep `.env*`, `.vercel`, dependencies and generated build output out of Git as already configured. An uncached `next/font/google` build needs access to Google Fonts; the compiled site serves its font locally.

## Local release check

Use Node 24.x and pnpm 10.18.1 from the repository root:

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm test
pnpm build
pnpm start --port 3100
```

Stop any existing production server on port 3100 before restarting it against a rebuilt output. Review http://localhost:3100. `pnpm build` includes TypeScript validation; the native Node tests emit a harmless module-type inference warning documented in the handoff.

The build should list all sixteen [approved content routes](../.planning/REQUIREMENTS.md) and `/icon.svg`. An unknown path such as `/rooms/unknown` must return 404.

## Media state

The current release candidate includes all 55 photographs: 41 supplied by the owner and 14 generated with explicit approval using the supplied photographs as references. All photograph flags are true. The supplied hero video is enabled at its canonical path, with reduced-motion and error-poster fallback. All media are present. The video has a visible framing reset at its loop boundary; its bytes are preserved. See the inventory in ASSETS.md and photograph prompts in IMAGE_GENERATION.md. Do not enable a flag before the corresponding file exists.

When supplied, place each WebP at `public` plus its exact URL from [ASSETS.md](../.planning/ASSETS.md), then enable that manifest entry. The video belongs at `public/videos/executive-hero-loop.mp4`; enable it in `data/hero-media.ts` after delivery. No component, placement or responsive-layout changes are needed. Do not generate substitutes or rename files.

If the user authorizes deployment before final media arrives, the hosted site should retain neutral production placeholders and make no missing-media requests. After final media delivery, review source ratios, central subject crops, image sizes/lazy loading, alt text, and actual video autoplay, pause/play, error fallback and reduced-motion behavior.

## Execution after authorization

1. Confirm the authorized Vercel account/project and whether the deployment is a preview or production release. Repository pushes and making the repository public require their own explicit authorization.
2. Configure the reviewed settings above. Keep repository visibility unchanged unless authorized. Connecting Git can create automatic future deployments, so include that behavior in the chosen publication method.
3. Deploy the approved commit with the agreed media state. Inspect the install/build logs for Node 24.x, pnpm 10.18.1 and a successful Next.js build.
4. Run the hosted checks below on the actual returned URL. Record the URL, commit, deployment environment, media state and observed results in the handoff. Local results are not proof of hosted success.

## Hosted smoke checks

- Open every approved content route directly; check an unknown room returns 404 and `/icon.svg` loads. Follow the header/footer, room-category and dining-menu links.
- Choose today's date, seven nights and two adults. Essential should total $1,134, Executive $1,764 and Signature $2,835. Review Executive, simulate payment, and confirm the same total and explicitly fictional sample access details.
- Reload checkout/confirmation, edit the selection, and repeat the journey through client navigation. Back/forward should restore the correct content. Invalid/direct selections must show recovery; changing a URL total must not change the calculated price.
- Check 320px mobile and a desktop width for overflow, the mobile menu, keyboard focus, gallery arrows/Escape and dialog/history scroll cleanup.
- Confirm checkout has no personal/card inputs, no money or booking claim, and the journey ends at confirmation. Keep the fictional portfolio disclosure visible.
- Inspect console/network failures. With placeholders, no `/images/` or `/videos/` file should be requested. With final media, verify the original paths and the media behavior described above.

The local M6 audit is recorded in [HANDOFF.md](../.planning/HANDOFF.md). Hosted verification and final-media checks remain pending until those steps can actually be performed.
