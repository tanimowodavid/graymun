import type { Metadata } from "next";
import Link from "next/link";
import { AssetImage } from "@/components/asset-image";
import { PageIntro, StayCta, editorialStyles as s } from "@/components/editorial";
import { rooms } from "@/data/rooms";
import { formatUsd } from "@/data/format-price";

export const metadata: Metadata = { title: "Rooms", description: "Compare Essential, Executive and Signature rooms at the fictional GRAY MÜN hotel." };

export default function RoomsPage() {
  return (
    <main id="main" tabIndex={-1} className={s.page}>
      <PageIntro title="Space for your own rhythm."><p>Three room categories, one considered approach to comfort. King beds, dedicated workspaces and breakfast included.</p></PageIntro>
      <section className={`${s.cards} page-width`} aria-label="Room categories">
        {rooms.map(room => <article className={s.card} key={room.slug}>
          <AssetImage id={room.image} sizes="(max-width: 48rem) 100vw, 30vw" />
          <h2>{room.name}</h2><p>{room.size} m². Up to two adults.</p><p>{room.description}</p>
          <p className={s.rate}>{formatUsd(room.nightlyRateCents)} / night</p>
          <Link href={`/rooms/${room.slug}`}>Explore {room.name}</Link>
        </article>)}
      </section>
      <section className={`${s.section} page-width`} aria-labelledby="compare-title">
        <h2 id="compare-title">Choose your space.</h2>
        <div className={s.tableScroll} tabIndex={0} role="region" aria-label="Scrollable room comparison">
          <table className={s.table}><caption>Illustrative nightly USD rates, inclusive of taxes and fees. Breakfast included.</caption>
            <thead><tr><th scope="col">In your room</th>{rooms.map(room => <th key={room.slug} scope="col">{room.name}</th>)}</tr></thead>
            <tbody>
              <tr><th scope="row">Space</th>{rooms.map(room => <td key={room.slug}>{room.size} m²</td>)}</tr>
              <tr><th scope="row">King bed</th>{rooms.map(room => <td key={room.slug}>Included</td>)}</tr>
              <tr><th scope="row">Workspace</th><td>Dedicated desk</td><td>Enhanced desk</td><td>Generous desk</td></tr>
              <tr><th scope="row">Living space</th><td>Bedroom</td><td>Lounge area</td><td>Separate living room</td></tr>
              <tr><th scope="row">Jacuzzi</th><td>No</td><td>Included</td><td>Included</td></tr>
              <tr><th scope="row">Nightly rate</th>{rooms.map(room => <td key={room.slug}>{formatUsd(room.nightlyRateCents)}</td>)}</tr>
            </tbody>
          </table>
        </div>
      </section>
      <StayCta />
    </main>
  );
}
