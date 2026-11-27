import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageIntro } from "@/components/editorial";
import { SelectionLoading } from "@/features/stay/purchase-ui";
import { DemoConfirmation } from "./demo-confirmation";

export const metadata: Metadata = { title: "Demo confirmation", robots: { index: false, follow: false } };
export default function ConfirmationPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageIntro title="Your demo summary."><p>A fictional stay, illustrated. Any room and access information shown here is a sample, with no real booking, payment or room access.</p></PageIntro>
      <Suspense fallback={<SelectionLoading />}><DemoConfirmation /></Suspense>
      <noscript><p className="page-width">Enable JavaScript to view a valid demo selection. <Link href="/">Return to the site</Link>.</p></noscript>
    </main>
  );
}
