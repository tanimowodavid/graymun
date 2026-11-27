import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { PageIntro } from "@/components/editorial";
import { SelectionLoading } from "@/features/stay/purchase-ui";
import { StayOptions } from "./stay-options";

export const metadata: Metadata = { title: "Choose a demo stay" };
export default function StayPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageIntro title="Make it your stay."><p>Choose your dates and compare three room categories. All prices are illustrative USD totals, inclusive of taxes and fees.</p></PageIntro>
      <Suspense fallback={<SelectionLoading />}><StayOptions /></Suspense>
      <noscript><p className="page-width">Enable JavaScript for the demo selection. You can still <Link href="/rooms">explore the rooms</Link>.</p></noscript>
    </main>
  );
}
