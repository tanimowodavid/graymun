"use client";

import { ButtonLink } from "@/components/button-link";
import { getRoom } from "@/data/rooms";
import { parseStaySelection } from "@/features/stay/selection";
import { useStayQuery } from "@/features/stay/use-stay-query";
import { PriceBreakdown, SelectionLoading, SelectionRecovery, StaySummary } from "@/features/stay/purchase-ui";
import styles from "@/features/stay/purchase.module.css";

const sampleRooms = { essential: "101", executive: "501", signature: "801" };

export function DemoConfirmation() {
  const { ready, query } = useStayQuery();
  if (!ready) return <SelectionLoading />;
  const selection = parseStaySelection(query);
  if (!selection) return <SelectionRecovery confirmation />;
  const room = getRoom(selection.category);
  return (
    <div className={`${styles.confirmation} page-width`}>
      <p className={styles.notice} role="status">Demo payment successful. No money was transferred and no real reservation was created. This is an illustrative confirmation, not proof of a booking or payment.</p>
      <StaySummary selection={selection} />
      <PriceBreakdown nightlyRateCents={room.nightlyRateCents} nights={selection.nights} />
      <section className={styles.access} aria-labelledby="sample-access-title">
        <h2 id="sample-access-title">An arrival, illustrated.</h2>
        <dl><div><dt>Illustrative room assignment</dt><dd>Sample room {sampleRooms[selection.category]}</dd></div><div><dt>Fictional access PIN</dt><dd>000 000 (sample)</dd></div></dl>
        <p>In the hotel concept, a guest could go directly to their room with a PIN, with a physical room card waiting inside. This sample PIN opens no real room. Reception assistance is part of the concept.</p>
        <p>No email is sent and no guest record is created. The demonstration ends here.</p>
      </section>
      <ButtonLink href="/">Return to the site</ButtonLink>
    </div>
  );
}
