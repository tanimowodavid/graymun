# Requirements and scope boundaries

## Public routes
| Route | Content |
|---|---|
| `/` | Editorial homepage |
| `/rooms` | Three room categories and comparison |
| `/rooms/essential`, `/rooms/executive`, `/rooms/signature` | Room details, photography, amenities, price, stay CTA |
| `/dining` | Restaurant and café, categorized sample menus with USD prices |
| `/experiences` | Pool, gym, physical boutique, housekeeping, laundry, ironing, parking |
| `/gallery` | Filterable masonry gallery, accessible full-screen viewing |
| `/about` | Brand story, staff, hospitality philosophy |
| `/contact`, `/faq` | Informational support, no live contact submission |
| `/stay` | Demo stay selection and room comparison |
| `/checkout` | Review and simulated payment |
| `/checkout/confirmation` | Illustrative confirmation |
| `/privacy`, `/terms` | Accurate demo disclosures, not invented real hotel legal policies |

Navigation: Rooms, Dining, Experiences, Gallery; primary CTA Find a stay. About/support/policies in footer. No separate digital arrival page. Homepage: navigation, video hero, search, philosophy, rooms, simple arrival explanation, dining, facilities, staff, gallery, closing CTA, footer. No fabricated reviews. Footer identifies fictional portfolio concept.

## Demo purchase
1. Choose arrival date (today through 365 days ahead), duration (1–30 nights), 1–2 adults; select category. No live availability claim or inventory checks. Show all three demo categories.
2. Show nightly base rate and complete total in USD, inclusive of taxes/fees. Apply 10% for 7–13 nights, 15% for 14–30 nights; discounts not cumulative. Use integer cents and validate input.
3. Review selection and clear notice: fictional hotel, no real booking or money. No guest details or card form. One explicit simulated payment action always succeeds for a valid selection; guard duplicate clicks.
4. Show confirmation message, selected category, dates/duration, total, illustrative room assignment and clearly fictional access PIN (e.g. masked or labeled sample). Explain direct arrival and physical card waiting inside. No real access, emails or reservation. Return to site. No further guest workflow.

Hotel concept: stays last 24 hours per purchased night from arrival; flexible arrival and free cancellation before 24 hours of arrival were earlier business concepts, not implemented or promised as actual demo services. Do not implement arrival scheduling, housekeeping buffers, extensions or cancellation flows. Date labels are illustrative, not actual access windows.

## Explicit exclusions
No backend, database, authentication, guest data collection, persistent guest records, real payment, booking engine, inventory management, guest dashboard, room access integration, staff/admin portal, food orders, laundry requests, housekeeping scheduling, concierge requests, notifications, invoices/receipts as separate systems, boutique catalog/cart/checkout, live contact form, CMS, analytics or time simulator. No real contact details or claims of a functioning hotel. No extra features without approval.
