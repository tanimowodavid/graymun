import type { Metadata } from "next";
import Link from "next/link";
import { editorialStyles as s } from "@/components/editorial";

export const metadata: Metadata = { title: "Privacy disclosure" };
export default function PrivacyPage() {
  return (
    <main id="main" tabIndex={-1} className={`${s.textPage} page-width`}>
      <h1>Privacy, plainly.</h1><p>This disclosure describes the GRAY MÜN portfolio demonstration. It is not a privacy policy for an operating hotel.</p>
      <h2>Information you enter</h2><p>The stay controls use an arrival date, a number of nights, an adult count and a room category. These nonpersonal preferences appear in the page URL as you move between selection, review and confirmation. They are not sent to a booking service or saved as guest records by this application.</p>
      <p>There are no account, contact, identity or payment fields. The contact page does not submit messages. No real booking or payment is created.</p>
      <h2>Storage and tracking</h2><p>This application does not add analytics, advertising trackers, tracking cookies or persistent guest records. Selection URLs let the same illustrative stay be shown after a reload. Your browser may keep these URLs in its history, and anyone with the URL can view the same demo selection. Confirmation is a presentation of the selection, not a transaction record.</p>
      <h2>Serving the site</h2><p>The server serving these pages receives normal web request information, such as the requested URL and connection metadata. This demo does not add a separate system to collect that information. Images and fonts are served as site assets; there are no embedded maps or social media widgets.</p>
      <h2>Explore with context</h2><p>Read the <Link href="/terms">demo terms</Link> or the <Link href="/faq">frequently asked questions</Link> for the boundaries of this fictional project.</p>
    </main>
  );
}
