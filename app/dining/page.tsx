import type { Metadata } from "next";
import Link from "next/link";
import { AssetImage } from "@/components/asset-image";
import { PageIntro, EditorialFeature, StayCta, editorialStyles as s } from "@/components/editorial";
import { formatUsd } from "@/data/format-price";
import { menu } from "./menu";
import styles from "./dining.module.css";

export const metadata: Metadata = { title: "Dining", description: "A restaurant, quiet café and illustrative menus at GRAY MÜN. A fictional hotel concept." };

export default function DiningPage() {
  return (
    <main id="main" tabIndex={-1} className={s.page}>
      <PageIntro title="Good food. Your own pace."><p>International favourites, regional specialties and a café worth slowing down for.</p></PageIntro>
      <div className={`page-width ${s.hero}`}><AssetImage id="D01" sizes="100vw" priority /></div>
      <section className={`${s.section} page-width`} aria-labelledby="restaurant-title"><div className={s.sectionHeading}><h2 id="restaurant-title">A table for your day.</h2><p>Breakfast is included in the hotel concept. Later, a considered menu brings together familiar flavours and regional dishes. Room service is available around the clock in the concept, with a limited overnight menu.</p></div><Link className={styles.menuLink} href="#sample-menu">Explore the sample menu</Link></section>
      <EditorialFeature image="D02" title="Your quiet corner."><p>A stone counter, a good coffee and a seat by the window. A place for a morning pause or an easy conversation.</p></EditorialFeature>
      <EditorialFeature image="D03" title="Care in the kitchen." reverse><p>Simple ingredients, thoughtful preparation and attention to the plate. The same considered approach, from breakfast to dinner.</p></EditorialFeature>
      <section id="sample-menu" className={`${s.section} page-width`} aria-labelledby="menu-title">
        <div className={s.sectionHeading}><h2 id="menu-title">Something for the moment.</h2><p>Illustrative menus and USD prices for this fictional hotel. Breakfast is included with a room; breakfast prices below illustrate standalone menu items. No food ordering is available.</p></div>
        <nav className={styles.categories} aria-label="Sample menu categories">{menu.map((group, index) => <Link key={group.name} href={`#menu-${index}`}>{group.name}</Link>)}</nav>
        {menu.map((group, index) => <section className={styles.menuGroup} id={`menu-${index}`} key={group.name} aria-labelledby={`menu-heading-${index}`}>
          <h3 id={`menu-heading-${index}`}>{group.name}</h3>
          <div className={styles.dishes}>{group.dishes.map(dish => <article key={dish.image} className={styles.dish}>
            <AssetImage id={dish.image} sizes="(max-width: 40rem) 100vw, (max-width: 64rem) 48vw, 30vw" />
            <div className={styles.dishHeading}><h4>{dish.name}</h4><span>{formatUsd(dish.priceCents)}</span></div><p>{dish.description}</p>
          </article>)}</div>
        </section>)}
      </section>
      <StayCta />
    </main>
  );
}
