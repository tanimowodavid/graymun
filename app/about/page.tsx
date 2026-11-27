import type { Metadata } from "next";
import { AssetImage } from "@/components/asset-image";
import { PageIntro, EditorialFeature, StayCta, editorialStyles as s } from "@/components/editorial";

export const metadata: Metadata = { title: "About", description: "The architecture, people and hospitality philosophy behind the fictional GRAY MÜN hotel." };

export default function AboutPage() {
  return (
    <main id="main" tabIndex={-1} className={s.page}>
      <PageIntro title="Considered, from the beginning."><p>GRAY MÜN is a fictional flagship hotel built around a simple idea: a stay should leave you with more time and space for yourself.</p></PageIntro>
      <div className={`page-width ${s.hero}`}><AssetImage id="A02" sizes="100vw" priority /></div>
      <EditorialFeature image="H02" title="A quieter city address."><p>A concrete-and-glass mid-rise in an unnamed business district. Eighty rooms, warm materials and a calm place to return to.</p><p>The architecture gives daylight room to move. Walnut, limestone and cream textiles bring warmth to the structure.</p></EditorialFeature>
      <EditorialFeature image="A01" title="Hospitality with a light touch." reverse><p>Privacy when you want it, personal assistance when you need it. A discreet reception and thoughtful people are part of the hotel concept.</p><p>Technology keeps the arrival idea simple. Human attention gives the stay its character.</p></EditorialFeature>
      <section className={`${s.section} page-width`} aria-labelledby="team-title"><div className={s.sectionHeading}><h2 id="team-title">Care is a team effort.</h2><p>The people pictured in the concept represent calm, professional hospitality. No real hotel team or operating business is claimed.</p></div><AssetImage id="A03" sizes="100vw" /></section>
      <EditorialFeature image="A04" title="Less, but considered."><p>Natural materials. Clear lines. A space that supports work and rest without demanding attention.</p><p>This portfolio explores a premium hotel identity and a simple digital stay journey. The hotel, rooms, menus and services are fictional.</p></EditorialFeature>
      <StayCta />
    </main>
  );
}
