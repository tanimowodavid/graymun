"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { getRoom } from "@/data/rooms";
import { formatUsd } from "@/data/format-price";
import { calculatePrice } from "@/features/stay/pricing";
import { parseStaySelection, stayUrl, type StaySelection } from "@/features/stay/selection";
import { useStayQuery } from "@/features/stay/use-stay-query";
import { PriceBreakdown, SelectionLoading, SelectionRecovery, StaySummary } from "@/features/stay/purchase-ui";
import styles from "@/features/stay/purchase.module.css";

function SimulatePayment({ selection }: { selection: StaySelection }) {
  const router = useRouter();
  const inFlight = useRef(false);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const total = calculatePrice(getRoom(selection.category).nightlyRateCents, selection.nights).totalCents;

  useEffect(() => {
    if (!pending) inFlight.current = false;
  }, [pending]);

  function completeDemo() {
    if (inFlight.current) return;
    const current = parseStaySelection(new URLSearchParams(window.location.search));
    if (!current) {
      setError("Your selection is no longer valid. Edit your stay before continuing.");
      return;
    }
    // Guard synchronously, before React renders the disabled button.
    inFlight.current = true;
    startTransition(() => router.replace(stayUrl("/checkout/confirmation", current)));
  }

  return (
    <div className={styles.payment}>
      <p id="payment-disclosure">Fictional hotel. This action simulates a successful payment of {formatUsd(total)}. No money is transferred, no real room is booked and no personal or card information is needed.</p>
      <button type="button" className="button button--solid" disabled={pending} aria-busy={pending} aria-describedby="payment-disclosure" onClick={completeDemo}>
        {pending ? "Completing the demo…" : "Simulate payment"}
      </button>
      {error && <p className={styles.error} role="alert">{error}</p>}
    </div>
  );
}

export function CheckoutReview() {
  const { ready, query } = useStayQuery();
  if (!ready) return <SelectionLoading />;
  const selection = parseStaySelection(query);
  if (!selection) return <SelectionRecovery />;
  const room = getRoom(selection.category);
  return (
    <div className={`${styles.review} page-width`}>
      <div><StaySummary selection={selection} compact /><Link href={stayUrl("/stay", selection)} className={styles.edit}>Edit your stay</Link></div>
      <div><PriceBreakdown nightlyRateCents={room.nightlyRateCents} nights={selection.nights} /><SimulatePayment key={query.toString()} selection={selection} /></div>
    </div>
  );
}
