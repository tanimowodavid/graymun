import { AssetImage } from "@/components/asset-image";
import { ButtonLink } from "@/components/button-link";
import { getRoom } from "@/data/rooms";
import { formatUsd } from "@/data/format-price";
import { calculatePrice } from "./pricing";
import { departureDate, formatStayDate, type StaySelection } from "./selection";
import styles from "./purchase.module.css";

export function SelectionLoading() {
  return <p className={`${styles.loading} page-width`} role="status">Reading your demo selection…</p>;
}

export function SelectionRecovery({ confirmation = false }: { confirmation?: boolean }) {
  return (
    <section className={`${styles.recovery} page-width`} aria-labelledby="selection-recovery-title">
      <h2 id="selection-recovery-title">{confirmation ? "No demo selection to show." : "Choose your stay first."}</h2>
      <p>Choose a valid arrival date, 1–30 nights, 1–2 adults and a room category. Nothing has been booked or charged.</p>
      <ButtonLink href="/stay">Choose a demo stay</ButtonLink>
    </section>
  );
}

export function StaySummary({ selection, compact = false }: { selection: StaySelection; compact?: boolean }) {
  const room = getRoom(selection.category);
  return (
    <section className={`${styles.summary} ${compact ? styles.compact : ""}`} aria-labelledby="selection-summary-title">
      <AssetImage id={room.image} sizes={compact ? "(max-width: 40rem) 100vw, 20vw" : "(max-width: 48rem) 100vw, 40vw"} />
      <div>
        <h2 id="selection-summary-title">{room.name}</h2><p>{room.size} m². King bed. Breakfast included.</p>
        <dl className={styles.details}>
          <div><dt>Illustrative arrival</dt><dd>{formatStayDate(selection.arrival)}</dd></div>
          <div><dt>Illustrative departure</dt><dd>{formatStayDate(departureDate(selection))}</dd></div>
          <div><dt>Duration</dt><dd>{selection.nights} {selection.nights === 1 ? "night" : "nights"}</dd></div>
          <div><dt>Guests</dt><dd>{selection.adults} {selection.adults === 1 ? "adult" : "adults"}</dd></div>
        </dl>
        <p className={styles.finePrint}>Date labels illustrate the stay and are not real room-access windows.</p>
      </div>
    </section>
  );
}

export function PriceBreakdown({ nightlyRateCents, nights }: { nightlyRateCents: number; nights: number }) {
  const price = calculatePrice(nightlyRateCents, nights);
  return (
    <div className={styles.priceBox}>
      <h2>Your demo total</h2>
      <dl className={styles.priceDetails}>
        <div><dt>Nightly base rate</dt><dd>{formatUsd(price.nightlyRateCents)}</dd></div>
        <div><dt>{nights} {nights === 1 ? "night" : "nights"}, before discount</dt><dd>{formatUsd(price.subtotalCents)}</dd></div>
        <div><dt>Length-of-stay discount ({price.discountPercent}%)</dt><dd>{price.discountCents ? "−" : ""}{formatUsd(price.discountCents)}</dd></div>
        <div className={styles.total}><dt>Total, USD</dt><dd data-demo-total={price.totalCents}>{formatUsd(price.totalCents)}</dd></div>
      </dl>
      <p className={styles.finePrint}>Taxes and fees included. No extra charges. This is an illustration; no money moves.</p>
    </div>
  );
}
