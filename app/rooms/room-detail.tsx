import type { Room } from "@/data/rooms";
import { AssetImage } from "@/components/asset-image";
import { ButtonLink } from "@/components/button-link";
import { PageIntro, StayCta, editorialStyles as s } from "@/components/editorial";
import { formatUsd } from "@/data/format-price";

export function RoomDetail({ room }: { room: Room }) {
  return (
    <main id="main" tabIndex={-1} className={s.page}>
      <PageIntro title={room.name} parent={{ href: "/rooms", label: "All rooms" }}><p>{room.description}</p></PageIntro>
      <div className={`page-width ${s.hero}`}><AssetImage id={room.hero} sizes="100vw" priority /></div>
      <section className="page-width" aria-label={`${room.name} room overview`}>
        <dl className={s.facts}><div><dt>Room size</dt><dd>{room.size} m²</dd></div><div><dt>Guests</dt><dd>1–2 adults</dd></div><div><dt>Nightly rate</dt><dd>{formatUsd(room.nightlyRateCents)}</dd></div></dl>
        <div className={s.section}><h2>Comfort, considered.</h2><ul className={s.amenities}>{room.amenities.map(amenity => <li key={amenity}>{amenity}</li>)}</ul>
          <p>Illustrative USD rate, inclusive of taxes and fees. This is a fictional room category, not live availability.</p>
          <p style={{ marginTop: "2rem" }}><ButtonLink href={`/stay?category=${room.slug}`}>Find a stay</ButtonLink></p>
        </div>
      </section>
      <section className={`${s.imageGrid} page-width`} aria-label={`Inside ${room.name}`}>
        {room.gallery.map(image => <figure key={image.id}><AssetImage id={image.id} sizes="(max-width: 30rem) 100vw, 48vw" /><figcaption>{image.caption}</figcaption></figure>)}
      </section>
      <StayCta />
    </main>
  );
}
