# GRAY MÜN — A premium hotel experience built for the web

**Stay on your terms.**

## Project overview

GRAY MÜN is a fictional premium hotel website that combines an editorial brand experience with an interactive room-purchase demonstration. I built it to show how thoughtful visual design and careful frontend engineering can work together: visitors can explore the hotel, compare rooms, choose a stay, review a transparent price and complete a clearly labeled simulated payment.

The project covers sixteen routes, fifty-five photographic assets and a cinematic video hero. Beneath the visual presentation, it handles calendar validation, tiered pricing, URL-based selection state, keyboard interactions, responsive media and navigation edge cases.

This is an independent portfolio concept. It does not represent a real hotel or process real reservations, payments or personal information.

| Detail | Description |
|---|---|
| Project type | Hospitality website and interactive purchase demonstration |
| Engineering focus | Frontend architecture, responsive UI, accessibility, validation and media integration |
| Stack | Next.js App Router, React, TypeScript, Tailwind CSS and CSS Modules |
| Content | Typed local room, menu, gallery and media data |
| Verification | ESLint, TypeScript/production build, native Node tests and Chrome browser checks |
| Current status | Implementation and local verification complete; deployment and live-site verification pending |

## The idea and the challenge

The fictional hotel serves professionals who value comfort, privacy and a straightforward arrival. Its identity needed to feel warm and architectural, while the interface needed to make practical decisions easy.

The central challenge was connecting those two experiences. Large images, spacious typography and a cinematic opening establish the brand, but the room-selection journey needs clear labels, dependable validation and an understandable total. I wanted the same site to support both exploration and completion without introducing unnecessary steps.

I also kept the scope deliberate. Building a convincing hotel interface did not require inventing an operational hotel platform. The project concentrates on public information and a short purchase demonstration, with clear disclosures about what the interaction does.

## My engineering contribution

My work on the project covered the application structure, reusable UI, public pages, room-selection journey, pricing and validation logic, accessibility behavior, asset integration and verification.

Key responsibilities included:

- Translating the hotel concept into a coherent set of pages and navigation paths.
- Establishing shared typography, colors, spacing, buttons and editorial patterns.
- Building responsive layouts for the homepage, room pages, dining, facilities, gallery and supporting content.
- Implementing selection, review and confirmation with validated state and consistent pricing.
- Handling keyboard navigation, dialog behavior, focus restoration and reduced-motion preferences.
- Integrating final media through a typed manifest without rebuilding page layouts.
- Investigating navigation bugs and checking the finished application against its intended behavior.

The media collection combines forty-one supplied photographs with fourteen AI-generated additions created using the supplied images as visual references. The hero video was supplied separately. Generation prompts and reference inputs are documented in the repository; the supplied photographs were preserved during the additions.

## Product experience

### Exploring the hotel

The homepage introduces the hotel through a room video, a stay-search form, three room categories, an arrival explanation, dining, facilities, staff and gallery sections. Alternating light and dark sections give the page a measured rhythm, while repeated calls to action connect the editorial content to the stay journey.

The public pages expand that story through room specifications and amenities, sample dining menus with USD prices, facilities, brand information, frequently asked questions and accurate demo policies. The gallery supports category filtering and a full-screen viewer with keyboard controls.

The room offering is intentionally small enough to compare:

| Category | Size | Nightly rate | Main distinction |
|---|---:|---:|---|
| Essential | 32 m² | $180 | King bed, dedicated workspace and rainfall shower |
| Executive | 48 m² | $280 | Larger workspace, lounge area and jacuzzi |
| Signature | 75 m² | $450 | Separate living area, panoramic views and jacuzzi |

These are illustrative prices for the fictional concept, not live hotel rates.

### Completing the demonstration

The purchase journey has four steps:

1. Choose an arrival date, duration and adult count.
2. Compare the three room categories and their complete totals.
3. Review the selected room and choose **Simulate payment**.
4. View a fictional confirmation with the stay summary and sample arrival details.

Every valid selection completes successfully. The confirmation ends the journey with a return link, rather than leading into a guest account or operational dashboard. No name, email, identity document or card details are requested.

## Visual design and responsive behavior

The visual system uses paper and charcoal surfaces, oversized regular-weight headings, thin borders, rectangular controls and generous spacing. Warm walnut, natural stone, cream textiles and city views provide contrast to the restrained interface.

Geist supplies a consistent typographic voice across navigation, editorial content and checkout. It is loaded through Next.js font optimization, and its Open Font License notice is retained in the project.

Responsive design changes the composition as the available space changes. The desktop stay form becomes a vertical form on smaller screens, room comparisons stack, gallery columns reduce, and the navigation becomes a full-screen mobile menu. Images use reserved frames and cover crops, with their important subjects positioned to remain useful at narrower widths.

The checkout uses a quieter light layout so the selected room, dates, discount and total remain easy to scan. It keeps the same type and control styles as the public pages, preserving continuity through the transition.

## Technical architecture

### Static content with focused client interactions

The application uses Next.js App Router and TypeScript. Editorial pages use server components and statically prerendered output, while client components handle interactions such as search, query-driven selections, gallery dialogs and video controls.

This keeps the architecture close to the actual requirements. Room descriptions, prices, menu items and gallery entries live in typed local data. React state handles local interaction; the project does not need a global state library, database, authentication layer or API service.

Feature-specific components and styles are colocated with their pages. Shared code is extracted where it serves a repeated need, including editorial primitives, the image component and stay-summary UI.

### Selection state that survives navigation

Arrival date, nights, adults and room category travel between pages through URL parameters. A valid selection can therefore survive refresh, direct entry and browser navigation without storing a guest record.

I treat those parameters as untrusted input. Parsing checks that required values appear once, dates use a valid calendar format, counts are integers within bounds and the category is recognized. Missing, duplicate, malformed or expired selections receive a recovery state.

Only approved selection fields are written into subsequent URLs. Prices are always recalculated from typed room rates, so adding a different total to the URL cannot change the displayed price. This is frontend input validation for a demonstration; it is not a substitute for server-side enforcement in a real payment system.

## Engineering challenges and decisions

### Calendar dates without timezone drift

Arrival is a calendar date, rather than an instant in time. Converting it casually through UTC can shift the displayed day for some visitors.

The implementation uses local calendar dates and calendar arithmetic. It accepts arrival from today through 365 days ahead, rejects impossible dates and validates against the browser's local day after hydration. Departure is calculated by adding calendar days, including across leap days, month boundaries and daylight-saving transitions.

The resulting behavior follows what visitors select in the form instead of silently shifting their stay because of a timezone conversion.

### Transparent prices using integer cents

Rates and totals are calculated in integer cents. The pricing function validates its inputs, checks safe integer limits, applies one discount and rounds that discount once.

The discount rules are explicit:

- One to six nights: base price.
- Seven to thirteen nights: 10% off.
- Fourteen to thirty nights: 15% off.

Breakfast, taxes and fees are included in the illustrative total. Seven Executive nights, for example, produce a $1,960 subtotal, a $196 discount and a final total of **$1,764**. The same calculation supports room comparison, review and confirmation.

Separating pricing into a pure function makes those rules easier to inspect and test independently of the interface.

### Guarding repeated payment actions

A disabled button alone does not prevent two clicks that arrive before React renders the pending state. The simulated-payment action therefore sets a synchronous reference guard before navigating, alongside a disabled pending button.

The action revalidates the selection against the browser's current date and then replaces the review route with confirmation. Browser checks verified that repeated synchronous clicks produce one confirmation transition. This protects the demo interaction; it does not claim real transaction idempotency.

### Correct behavior across cached routes

Some of the most useful debugging work involved navigation after pages had already been visited. Testing exposed two subtle failures: a native dialog could remain above a different page, and fragment history could restore a URL while the wrong cached page content stayed visible.

I addressed these cases with dialog cleanup on route/history changes, restoration of scroll and visible-trigger focus, and framework-aware links for dining fragments. The skip link focuses the active visible main landmark without creating another fragment-history entry.

These fixes improved journeys involving menus, gallery viewing, back/forward navigation and repeated checkout flows. They also reinforced the value of testing beyond an initial page load.

### Integrating media without changing layouts

A typed asset manifest records each photograph's ID, canonical URL, ratio, alternative text and readiness. A shared component renders either a reserved placeholder or Next.js Image inside the same frame.

That boundary allowed the pages to be built before the final media arrived. Adding images changed files and readiness flags, while the components and responsive layouts remained intact. Reused photographs share one source file.

The first forty-one delivered files contained PNG data under WebP filenames. Encoding actual WebP while preserving their paths and dimensions reduced that collection from approximately **95.3 MB to 7.2 MB**. The fourteen generated additions contribute approximately **2.0 MB**. These figures describe source-file size reduction, not measured page-load speed or a Lighthouse result.

Below-fold images are lazy-loaded, responsive sizes guide image delivery, and the main hero receives priority. The supplied video supports muted inline autoplay, pause/resume and a static poster fallback. Visitors requesting reduced motion receive the poster without a video request. The supplied camera movement visibly resets at the loop boundary, so the finished implementation does not claim a seamless loop.

## Accessibility work

Accessibility decisions were part of the implementation and review process:

- Semantic page landmarks, one main heading per active page and skip navigation.
- Labeled form fields, associated errors and focus on the first invalid control.
- Visible focus indicators and reviewed text/control contrast.
- Keyboard-accessible mobile navigation and gallery controls.
- Escape-to-close behavior and focus restoration for dialogs.
- Meaningful image alternatives and empty alternatives for decorative repeats.
- A video pause control, reduced-motion handling and a poster after media failure.

Checks covered the implemented states in Chrome. This work is not presented as a formal accessibility certification or a complete screen-reader/cross-browser audit.

## Testing and verification

Nine native Node tests cover date boundaries, invalid and leap dates, adult/night limits, pricing thresholds, rounding, unsafe values, URL parsing and departure-date arithmetic. The tests were also run in America/Los_Angeles and Pacific/Kiritimati to check calendar behavior across substantially different timezones.

Browser verification covered successful purchases for all categories, discount boundaries, invalid/direct entry, refresh, repeated clicks, price tampering, edit links, cached navigation and browser history.

The broader layout review covered all sixteen routes at 320, 390, 768, 1024 and 1440 pixels. After media integration, forty-four desktop/mobile route states were checked, including each category's checkout and confirmation. All fifty-five photographs loaded and decoded in those checks. Separate video checks covered autoplay, pause/resume, loop wrap, responsive sizing, reduced motion, poster fallback and partial-content serving.

ESLint and the production build, including TypeScript validation and static generation, passed. Unknown room URLs return a genuine 404 response. The reported evidence is local verification; a hosted deployment has not yet been verified.

## Scope and tradeoffs

The project deliberately avoids personal-data collection, real transactions, live availability, guest accounts, service ordering, analytics and hotel operations. Keeping those systems outside the brief made room for stronger interface behavior and a clearer demonstration.

Confirmation is a reproducible presentation state. Opening a valid confirmation URL shows the illustration; it does not prove a payment or reservation occurred. A real booking product would require separate backend contracts, authoritative availability and pricing, payment verification, access controls and operational processes. Those are outside this project's delivered scope.

## Outcome and what this project demonstrates

The result is a complete local portfolio implementation with sixteen routes, a consistent visual identity, all planned photographic assets, a working video hero and a validated purchase demonstration. Deployment and verification of the live experience are the remaining delivery steps.

As an engineering project, GRAY MÜN demonstrates my ability to connect visual design with maintainable application structure, model a small domain carefully, handle edge cases, integrate media responsibly and verify behavior across complete user journeys.

The most valuable lesson was that polish depends on the connections between features. Correct totals matter across comparison and confirmation; a dialog must behave correctly after navigation; a date must remain the same day after refresh; a large video must respect motion preferences. Working through those connections made the project more dependable than a collection of attractive individual pages.

## Short description for a project card

GRAY MÜN is a sixteen-page premium hotel concept built with Next.js, React and TypeScript. It combines editorial design, a cinematic video hero and an accessible image gallery with a validated stay-selection and simulated checkout flow. The project emphasizes responsive UI, reliable date and pricing logic, thoughtful media delivery and clear application boundaries.

**Suggested tags:** Next.js · React · TypeScript · Frontend Engineering · Responsive Design · Accessibility · UI Development · Testing
