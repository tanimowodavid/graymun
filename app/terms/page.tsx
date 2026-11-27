import type { Metadata } from "next";
import Link from "next/link";
import { editorialStyles as s } from "@/components/editorial";

export const metadata: Metadata = { title: "Demo terms" };
export default function TermsPage() {
  return (
    <main id="main" tabIndex={-1} className={`${s.textPage} page-width`}>
      <h1>A fictional stay.</h1><p>GRAY MÜN is a portfolio demonstration of a premium hotel identity and website. It is not an operating hotel or a service for reserving accommodation.</p>
      <h2>Illustrative content</h2><p>Room categories, prices, menus, facilities and services are part of the fictional concept. They are not offers of real accommodation, food, goods or guest services. Photographic spaces and people represent the concept rather than an actual hotel business.</p>
      <h2>No transactions</h2><p>Choosing dates or exploring rooms does not create a booking, contract for accommodation or payment. Any simulated purchase, confirmation, room assignment or access PIN shown in the demonstration is illustrative only. No money is transferred and no real room can be accessed.</p>
      <h2>No operational services</h2><p>This site cannot arrange arrival times, cancellations, extensions, food orders, housekeeping, laundry or boutique purchases. There are no real guest accounts, hotel support channels or staff operations behind it.</p>
      <h2>Personal information</h2><p>The demonstration does not require personal, identity or card information. Read the <Link href="/privacy">privacy disclosure</Link> to understand the limited nonpersonal preferences used by the site.</p>
      <p>For a guide to the concept, see the <Link href="/faq">frequently asked questions</Link>.</p>
    </main>
  );
}
