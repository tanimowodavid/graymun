# Architecture

Single Next.js application using App Router, TypeScript and Tailwind where supported by the initialized repository. Inspect actual versions and scripts before changes. React state for local interactions; no global state library unless explicitly approved. Motion and Lucide optional where justified. Static typed local content, optimized local media, server components by default and client components only for interaction. No backend/API routes or database needed.

Suggested structure (adapt to existing conventions):
```
app/ or src/app/
  (marketing)/   # public routes and colocated sections
  (purchase)/    # stay, checkout, confirmation
  layout.tsx
  globals.css
components/      # genuinely shared UI
features/stay/   # selection, validation, pure pricing logic
 data/           # typed room, menu, gallery content
public/images/
public/videos/
```

Keep route-specific code colocated. Use simple typed selection data (category, arrival date, nights, adults). Carry only nonpersonal selection fields between routes via validated URL parameters or a small shared client context; handle direct entry, refresh and invalid selection gracefully. No need for persistent browser records. Confirmation is a presentation state, not a transaction. Avoid claiming a real payment or booking. Use local calendar date handling consistently; avoid UTC date shifts. Pricing in integer cents; format USD at display.

Accessibility: semantic landmarks, keyboard menus/lightbox, focus management, labels, contrast, reduced motion and video pause. Optimize images with dimensions and responsive sizes; lazy-load below fold. Use static poster if video unavailable. Target WCAG 2.2 AA where applicable. Test pricing boundaries, date/occupancy validation, successful checkout and responsive navigation; use existing lint/type/build scripts and lightweight automated tests where justified. Vercel deployment proposed; CI optional if existing setup or useful, not a prerequisite.
