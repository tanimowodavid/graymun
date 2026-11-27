"use client";

import Link from "next/link";
import { AssetImage } from "@/components/asset-image";
import { rooms } from "@/data/rooms";
import { formatUsd } from "@/data/format-price";
import { StaySearch } from "@/app/stay-search";
import { calculatePrice } from "@/features/stay/pricing";
import { parseStaySearch, readCategory, stayUrl } from "@/features/stay/selection";
import { useStayQuery } from "@/features/stay/use-stay-query";
import { SelectionLoading } from "@/features/stay/purchase-ui";
import styles from "@/features/stay/purchase.module.css";

export function StayOptions() {
  const { ready, query } = useStayQuery();
  if (!ready) return <SelectionLoading />;
  const values = parseStaySearch(query);
  const category = readCategory(query);
  const hasDates = ["arrival", "nights", "adults"].some(key => query.has(key));
  const invalid = (hasDates && !values) || (query.has("category") && !category);
  return (
    <>
      {invalid && <p role="alert" className={`${styles.notice} page-width`}>Some selection details are missing, invalid or out of date. Choose valid details below; no booking or payment has been made.</p>}
      <StaySearch id="stay-controls" key={values ? `${values.arrival}/${values.nights}/${values.adults}` : "empty"} initialValues={values} category={category ?? undefined} />
      <section className={`${styles.options} page-width`} aria-labelledby="choose-room-title">
        <h2 id="choose-room-title">Choose your space.</h2>
        <p className={styles.selectionLabel}>All three demo categories are shown. No inventory or availability checks.</p>
        <div className={styles.cards}>
          {rooms.map(room => {
            const price = values ? calculatePrice(room.nightlyRateCents, values.nights) : null;
            return <article key={room.slug} className={`${styles.card} ${category === room.slug ? styles.highlight : ""}`}>
              <AssetImage id={room.image} sizes="(max-width: 48rem) 100vw, 30vw" />
              <h3>{room.name}</h3><p>{room.size} m². King bed. Up to two adults.</p><p>{room.description}</p>
              <p className={styles.finePrint}>Base rate: {formatUsd(room.nightlyRateCents)} / night. Breakfast included.</p>
              {price && <><p className={styles.cardTotal} data-room-total={room.slug} data-total-cents={price.totalCents}>{formatUsd(price.totalCents)} total</p><p className={styles.finePrint}>{price.discountPercent ? `${price.discountPercent}% length-of-stay discount applied.` : "No length-of-stay discount for 1–6 nights."} Taxes and fees included.</p></>}
              {values ? <Link className="button button--solid" href={stayUrl("/checkout", { ...values, category: room.slug })}>Review {room.name}</Link> : <span className={styles.unavailable}>Choose dates above to see the total and continue.</span>}
            </article>;
          })}
        </div>
        <p className={styles.finePrint}>Save 10% for 7–13 nights or 15% for 14–30 nights. Discounts do not combine.</p>
      </section>
    </>
  );
}
