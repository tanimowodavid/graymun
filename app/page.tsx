import { AssetImage } from "@/components/asset-image";
import type { AssetId } from "@/data/assets";
import styles from "./home.module.css";

const nightlyRate = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const rooms = [
  { name: "Essential", image: "R01", size: 32, nightlyRateCents: 18000, description: "Everything you need, thoughtfully placed. A king bed, dedicated workspace and a view of the city." },
  { name: "Executive", image: "R02", size: 48, nightlyRateCents: 28000, description: "More room to find your rhythm. A generous workspace, a quiet lounge and a jacuzzi to unwind." },
  { name: "Signature", image: "R03", size: 75, nightlyRateCents: 45000, description: "Space to make your own. A separate living room, panoramic windows and a private jacuzzi." },
] satisfies { name: string; image: AssetId; size: number; nightlyRateCents: number; description: string }[];

const gallery = [
  { id: "A02", caption: "A welcome in the city" },
  { id: "EX02", caption: "Room to unwind" },
  { id: "E04", caption: "A slower moment" },
  { id: "F07", caption: "Something worth staying in for" },
  { id: "A04", caption: "Considered in every detail" },
] satisfies { id: AssetId; caption: string }[];

function PreviewAction({ children }: { children: React.ReactNode }) {
  return <span className={styles.pendingAction} aria-disabled="true">{children}<span className="sr-only"> (not active in this layout preview)</span></span>;
}

// M2 visual review. Interaction and final route wiring follow in M3–M5.
export default function Home() {
  return (
    <main id="main" tabIndex={-1} className={styles.home}>
      <section className="hero-preview" aria-labelledby="hero-title">
        <AssetImage id="H01" sizes="100vw" priority decorative className="hero-media" />
        <div className="hero-copy page-width">
          <h1 id="hero-title">Stay on<br />your terms.</h1>
          <p>Space to settle. Room to be yourself.</p>
        </div>
      </section>

      <section className={`${styles.stayPreview} page-width`} aria-label="Demo stay search layout preview">
        <div className={styles.searchField}><span>Arrival</span><strong>Choose a date</strong></div>
        <div className={styles.searchField}><span>Duration</span><strong>1 night</strong></div>
        <div className={styles.searchField}><span>Guests</span><strong>2 adults</strong></div>
        <span className={`button button--solid ${styles.searchAction}`} aria-disabled="true">Find a stay</span>
      </section>
      <p className={`${styles.previewNotice} page-width`} id="preview">Homepage layout preview. Stay selection and links to future pages are not active yet. Fictional hotel; no real bookings.</p>

      <section className={`${styles.section} ${styles.split} page-width`} aria-labelledby="philosophy-title">
        <AssetImage id="H02" sizes="(max-width: 48rem) 100vw, 54vw" />
        <div className={styles.copy}>
          <h2 id="philosophy-title">The city outside.<br />Your space within.</h2>
          <p>Warm walnut. Natural stone. Light that moves with the day. A quiet retreat in the heart of the business district, designed to feel easy from the moment you arrive.</p>
          <p>Privacy when you want it. A familiar face when you need one.</p>
          <PreviewAction>Our philosophy</PreviewAction>
        </div>
      </section>

      <section className={styles.dark} id="rooms" aria-labelledby="rooms-title">
        <div className={`${styles.section} page-width`}>
          <div className={styles.sectionHeading}>
            <h2 id="rooms-title">Find your kind<br />of room.</h2>
            <div><p>Three ways to settle in. King beds, dedicated workspaces and breakfast included in every stay.</p><PreviewAction>Explore the rooms</PreviewAction></div>
          </div>
          <div className={styles.roomGrid}>
            {rooms.map((room) => (
              <article key={room.image} className={styles.roomCard}>
                <AssetImage id={room.image} sizes="(max-width: 48rem) 100vw, 30vw" />
                <div className={styles.roomTitle}><h3>{room.name}</h3><span>{room.size} m²</span></div>
                <p>{room.description}</p>
                <div className={styles.roomRate}><span>{nightlyRate.format(room.nightlyRateCents / 100)} <small>/ night</small></span><PreviewAction>View room</PreviewAction></div>
              </article>
            ))}
          </div>
          <p className={styles.finePrint}>Illustrative USD rates, inclusive of taxes and fees. Up to two adults per room.</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.split} page-width`} aria-labelledby="arrival-title">
        <div className={styles.copy}>
          <h2 id="arrival-title">Less waiting.<br />More arriving.</h2>
          <p>A simple arrival concept, built around getting you comfortably inside.</p>
          <ol className={styles.steps}>
            <li><h3>Choose your stay</h3><p>Pick a room and the time you need.</p></li>
            <li><h3>Arrive with your PIN</h3><p>Go directly to your room with an illustrative access PIN.</p></li>
            <li><h3>Make yourself at home</h3><p>A physical room card waits inside. Reception is there when you need a hand.</p></li>
          </ol>
          <p className={styles.finePrint}>An illustration of the hotel concept. The demo creates no booking or real room access.</p>
        </div>
        <AssetImage id="H03" sizes="(max-width: 48rem) 100vw, 46vw" />
      </section>

      <section className={styles.dark} id="dining" aria-labelledby="dining-title">
        <div className={`${styles.section} page-width`}>
          <div className={styles.sectionHeading}>
            <h2 id="dining-title">Good food.<br />Your own pace.</h2>
            <div><p>Start with breakfast. Linger over dinner. Find your usual spot for a coffee in between.</p><PreviewAction>Discover dining</PreviewAction></div>
          </div>
          <div className={styles.diningGrid}>
            <figure><AssetImage id="D01" sizes="(max-width: 48rem) 100vw, 58vw" /><figcaption><h3>The restaurant</h3><p>International favourites and regional specialties, served in a warm, unhurried setting.</p></figcaption></figure>
            <figure className={styles.cafe}><AssetImage id="D02" sizes="(max-width: 48rem) 100vw, 30vw" /><figcaption><h3>The café</h3><p>A good coffee. A quiet corner. A little time for yourself.</p></figcaption></figure>
          </div>
        </div>
      </section>

      <section className={`${styles.section} page-width`} id="experiences" aria-labelledby="facilities-title">
        <div className={styles.sectionHeading}>
          <h2 id="facilities-title">Make room<br />for yourself.</h2>
          <div><p>A swim, a workout or something fresh to wear. Small comforts that make a day feel like your own.</p><PreviewAction>Explore the experiences</PreviewAction></div>
        </div>
        <div className={styles.facilityGrid}>
          <figure className={styles.pool}><AssetImage id="E01" sizes="(max-width: 48rem) 100vw, 58vw" /><figcaption><h3>A quieter kind of pool</h3><p>Warm water, limestone and space to slow down.</p></figcaption></figure>
          <div className={styles.facilitySide}>
            <figure><AssetImage id="E02" sizes="(max-width: 48rem) 100vw, 28vw" /><figcaption><h3>Keep your rhythm</h3><p>A compact fitness studio for your daily routine.</p></figcaption></figure>
            <figure><AssetImage id="E03" sizes="(max-width: 48rem) 100vw, 28vw" /><figcaption><h3>The boutique</h3><p>Business essentials and premium casual clothing, in store.</p></figcaption></figure>
          </div>
        </div>
        <p className={styles.finePrint}>Facilities are part of the fictional hotel offering, for registered guests only.</p>
      </section>

      <section className={styles.dark} aria-labelledby="people-title">
        <div className={`${styles.section} ${styles.split} page-width`}>
          <AssetImage id="A01" sizes="(max-width: 48rem) 100vw, 54vw" />
          <div className={styles.copy}>
            <h2 id="people-title">A human touch.<br />Naturally.</h2>
            <p>The best service knows when to step forward and when to give you space. Thoughtful people, quietly taking care of the details.</p>
            <PreviewAction>Meet GRAY MÜN</PreviewAction>
          </div>
        </div>
      </section>

      <section className={`${styles.section} page-width`} id="gallery" aria-labelledby="gallery-title">
        <div className={styles.sectionHeading}><h2 id="gallery-title">A closer look.</h2><PreviewAction>View the gallery</PreviewAction></div>
        <div className={styles.galleryGrid}>
          {gallery.map((image, index) => (
            <figure key={image.id}>
              <AssetImage id={image.id} sizes={index === 0 ? "(max-width: 48rem) 100vw, 60vw" : "(max-width: 25rem) 100vw, (max-width: 48rem) 50vw, 30vw"} />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <AssetImage id="A02" sizes="100vw" decorative className={styles.closingMedia} />
        <div className={`${styles.closingCopy} page-width`}>
          <h2 id="closing-title">A little more<br />on your terms.</h2>
          <span className="button button--outline" aria-disabled="true">Find a stay<span className="sr-only"> (not active in this layout preview)</span></span>
        </div>
      </section>
    </main>
  );
}
