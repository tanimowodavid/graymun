import type { Metadata } from "next";
import { PageIntro, EditorialFeature, StayCta, editorialStyles as s } from "@/components/editorial";

export const metadata: Metadata = { title: "Experiences", description: "Pool, fitness, boutique and thoughtful everyday comforts in the fictional GRAY MÜN hotel." };

export default function ExperiencesPage() {
  return (
    <main id="main" tabIndex={-1} className={s.page}>
      <PageIntro title="A little time for yourself."><p>Keep your rhythm or change your pace. Considered spaces and everyday comforts, for registered guests in the hotel concept.</p></PageIntro>
      <EditorialFeature image="E01" detail="E04" detailCaption="A place to pause by the water." title="A quieter kind of pool."><p>An indoor heated pool, natural limestone and a few comfortable loungers. A gentle start to the morning or a quiet end to the day.</p></EditorialFeature>
      <EditorialFeature image="E02" detail="E05" detailCaption="The essentials for your routine." title="Keep your rhythm." reverse><p>A compact fitness studio with cardio equipment and weights. Room for a focused workout without leaving the hotel.</p></EditorialFeature>
      <EditorialFeature image="E03" detail="E06" detailCaption="Considered pieces, in store." title="The boutique."><p>Tailored business essentials and premium casual clothing in a small physical boutique. A thoughtful stop for something you need while away.</p><p>The boutique is an in-person space. There is no online catalogue, cart or ordering.</p></EditorialFeature>
      <EditorialFeature image="E07" detail="E08" detailCaption="Laundry and ironing, thoughtfully handled." title="The details, taken care of." reverse><h3>Housekeeping</h3><p>In the hotel concept, fresh linens and a room cared for at a guest-selected time.</p><h3>Laundry and ironing</h3><p>Fresh clothes and pressed essentials, part of the everyday service offering. These services cannot be requested through this demo.</p></EditorialFeature>
      <EditorialFeature image="E09" title="An easy arrival."><p>Complimentary secure parking is part of the hotel concept. A covered place to leave the car and settle into your stay.</p><p>All spaces and services shown are illustrative. This site does not operate a hotel or manage service requests.</p></EditorialFeature>
      <StayCta />
    </main>
  );
}
