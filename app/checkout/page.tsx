import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageIntro } from "@/components/editorial";
import { SelectionLoading } from "@/features/stay/purchase-ui";
import { CheckoutReview } from "./checkout-review";

export const metadata: Metadata = { title: "Review your demo stay", robots: { index: false, follow: false } };
export default function CheckoutPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageIntro title="A moment to review."><p>Your room, dates and complete illustrative total. One explicit action completes this demonstration; no payment details are collected.</p></PageIntro>
      <Suspense fallback={<SelectionLoading />}><CheckoutReview /></Suspense>
      <noscript><p className="page-width">JavaScript is needed for the simulated checkout. <Link href="/rooms">Return to the rooms</Link>.</p></noscript>
    </main>
  );
}
