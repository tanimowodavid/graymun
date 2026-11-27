import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro, EditorialFeature, editorialStyles as s } from "@/components/editorial";

export const metadata: Metadata = { title: "Contact and support", description: "Information about the GRAY MÜN portfolio demo. No real hotel contact or live support service." };
export default function ContactPage() {
  return (
    <main id="main" tabIndex={-1} className={s.page}>
      <PageIntro title="A little clarity."><p>Questions about the rooms, the hotel concept or how the demonstration works?</p></PageIntro>
      <EditorialFeature image="A01" title="Start with the details."><p>Our <Link href="/faq">frequently asked questions</Link> explain the rooms, facilities and demo boundaries.</p><p>GRAY MÜN is a fictional portfolio concept. There is no operational hotel, live reception, support inbox or phone line behind this site.</p><p>This page does not send messages or collect contact details. You can <Link href="/rooms">explore the rooms</Link> or read the <Link href="/terms">demo terms</Link>.</p></EditorialFeature>
    </main>
  );
}
