import type { Metadata } from "next";
import Link from "next/link";
import { editorialStyles as s } from "@/components/editorial";
import styles from "./faq.module.css";

export const metadata: Metadata = { title: "Frequently asked questions" };
const questions = [
  { question: "Is GRAY MÜN a real hotel?", answer: "No. GRAY MÜN is a fictional portfolio project. The rooms, amenities, menus and arrival experience illustrate a hospitality concept. This website cannot reserve accommodation or take real payment." },
  { question: "What are the room categories?", answer: "Essential is 32 m², Executive is 48 m² and Signature is 75 m². Every category has a king bed and dedicated workspace. Executive adds a lounge area and jacuzzi; Signature has a separate living room, panoramic views and a jacuzzi. Essential has a rainfall shower and no jacuzzi." },
  { question: "How many guests can stay in a room?", answer: "The concept accommodates one or two adults per room, with king beds only." },
  { question: "What do the prices include?", answer: "Illustrative nightly rates are $180 for Essential, $280 for Executive and $450 for Signature, in USD and inclusive of taxes and fees. Breakfast is included in the hotel concept." },
  { question: "How do longer-stay discounts work?", answer: "The demo applies 10% off the base total for 7–13 nights or 15% for 14–30 nights. Discounts do not combine. The total includes taxes and fees, with no added charges." },
  { question: "What happens when I simulate payment?", answer: "For a valid selection, the demo always shows an illustrative success confirmation. There are no payment or guest-detail fields, no money transfer and no real booking. Refreshing a valid confirmation URL shows the same fictional presentation, not a payment record." },
  { question: "What dates and duration can I explore?", answer: "The demo date controls accept today through 365 days ahead, for 1–30 nights and 1–2 adults. They do not check actual availability or create a booking." },
  { question: "How does the arrival concept work?", answer: "The idea is to go directly to a room with an illustrative PIN, with a physical room card waiting inside. Any access information shown in the demo is fictional and opens no real room. Reception assistance is part of the concept." },
  { question: "Can I order food, shop or request a service here?", answer: "No. The restaurant menus, physical boutique, housekeeping, laundry and ironing are informational. There are no food orders, online shopping or service request tools." },
  { question: "Who are the facilities for?", answer: "In the hotel concept, the indoor pool, fitness studio and other facilities are for registered guests. Complimentary secure parking is included. No actual facilities or access are provided by this demo." },
  { question: "Can I cancel or extend a stay?", answer: "There is no real reservation to cancel or extend. This demonstration does not provide cancellation, stay extensions or arrival scheduling." },
  { question: "Do I need to provide personal or payment information?", answer: "No. The demo does not ask for names, contact details, identity documents or card information. Date and guest preferences are illustrative, nonpersonal selections." },
];

export default function FaqPage() {
  return (
    <main id="main" tabIndex={-1} className={`${s.textPage} page-width`}>
      <h1>A few things to know.</h1><p>Clear answers about a fictional hotel and its demonstration.</p>
      <div className={styles.questions}>{questions.map(item => <details key={item.question} className={styles.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
      <p>For more detail, read the <Link href="/privacy">privacy disclosure</Link> and <Link href="/terms">demo terms</Link>.</p>
    </main>
  );
}
