# GRAY MÜN — Stay on your terms.

GRAY MÜN is a fictional premium hotel concept expressed through a sixteen-page Next.js website. The project pairs an editorial brand experience with a working room-purchase demonstration. It explores how a hotel can communicate privacy, comfort and an easier arrival through a small, understandable interface.

## The brief

The imagined flagship has eighty rooms in an unnamed city business district. Three categories establish a clear progression: Essential at 32 m², Executive at 48 m² and Signature at 75 m². Each includes a king bed, workspace and breakfast; the larger categories add living space and a jacuzzi.

The website needed to explain that offering and demonstrate a successful purchase while collecting no personal or payment information. Facilities remain editorial content. The physical boutique has no online catalog, and the journey ends at confirmation.

## An architectural visual language

Large regular-weight Geist headings, generous spacing, sharp rectangles and alternating paper/charcoal sections establish a restrained identity. The homepage moves from a cinematic room hero through room choices, an arrival explanation, dining, facilities, staff and a gallery. Asymmetric image groupings give these sections a different rhythm while shared typography and spacing keep them connected.

Checkout uses a quieter light layout with the same typography and buttons. Its emphasis shifts toward dates, the selected room and the complete price. The fictional-hotel disclosure appears throughout the site and beside the simulated payment action.

The project owner supplied forty-one of the fifty-five specified photographs and explicitly authorized generating the fourteen missing images using those photographs as visual references. All fifty-five now appear throughout the site; the supplied files remain unchanged. The hero plays the supplied Executive bedroom video, with its matching poster as fallback. [Generation prompts and references](IMAGE_GENERATION.md) record the photograph additions.

## Media planned as part of the layout

[ASSETS.md](../.planning/ASSETS.md) defines fifty-five unique photographs, their original filenames, page placements, aspect ratios and alternative text. A typed manifest keeps each reused photograph under one ID. A readiness flag determines whether the component renders a placeholder or Next.js Image inside the same reserved frame.

This allows final media to replace placeholders without changing page components or layouts. Development labels identify the expected asset; production placeholders remain neutral and never request an absent file. The supplied hero video follows the same readiness boundary, with a poster, reduced-motion fallback and pause/play control.

## A complete, bounded demonstration

The purchase path has four steps:

1. Choose an arrival date, duration and adult count.
2. Compare all three categories with their complete totals.
3. Review the selected room and explicitly simulate payment.
4. See a fictional confirmation, sample room/PIN and arrival explanation.

Prices use integer cents from typed room data. Discounts apply once: 10% at seven nights and 15% at fourteen. For example, seven Executive nights total $1,764, and fourteen Signature nights total $5,355. There are no hidden fees or inventory checks.

Only arrival, nights, adults and category travel in the URL. The interface rejects incomplete, duplicate, malformed and out-of-range values, and derives the price again from room data. A synchronous guard prevents repeated payment clicks. Refresh and direct navigation restore valid selections; a confirmation is deliberately presentation state, with no transaction record behind it.

## Engineering choices

The application uses Next.js App Router, React, TypeScript and Tailwind alongside colocated CSS Modules. Server-rendered static shells handle the editorial content. Small client components own search, selection, dialogs and simulated payment. Typed local content and pure date/pricing helpers keep the implementation understandable without a backend or global state library.

Date validation runs against the browser's local day after hydration, and calendar arithmetic avoids shifting dates through UTC. Shared image, editorial and purchase primitives serve repeated needs; page-specific content and styles stay with their consumers.

Testing cached navigation revealed that native dialogs could remain above another page, and fragment history could restore a URL while leaving different content visible. Dialog history cleanup, framework-aware dining links and a skip link that focuses the visible landmark address those cases.

## Verification and current outcome

The local production build prerenders all sixteen content routes. Lint, TypeScript/build checks and nine native Node tests pass. Tests cover dates, occupancy, discount boundaries, rounding and query validation. Browser checks cover the successful purchase, duplicate clicks, price tampering, invalid/direct entry, reloads, cached navigation and back/forward restoration.

The whole site was reviewed in Chrome at 320, 390, 768, 1024 and 1440px. Checks found no horizontal overflow, collapsed media frames, unresolved links or broken label/description references in the reviewed states. Keyboard verification covers skip navigation, mobile menus and gallery controls. Focus indicators, form borders and text over image areas received a contrast pass.

These are implementation checks, not user-research findings or accessibility certification. No conversion, business-impact, Lighthouse or cross-browser score is claimed. The first image delivery was encoded as actual WebP at unchanged paths and dimensions, reducing its combined source size from 95.3 MB to 7.2 MB. Fourteen authorized generated additions use another 2.0 MB. The supplied 4.2 MB video passed Chrome autoplay, pause/resume, looping, responsive sizing, reduced-motion and error-poster checks. Its forward camera movement visibly resets at the loop boundary; the source footage is preserved. A hosted experience has not yet been verified.

The result is a locally verified portfolio implementation ready for review with all fifty-five photographs. [The handoff](../.planning/HANDOFF.md) records the detailed evidence and remaining steps.
