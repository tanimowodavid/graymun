import type { Metadata } from "next";
import { PageIntro, StayCta, editorialStyles as s } from "@/components/editorial";
import { Gallery } from "./gallery";

export const metadata: Metadata = { title: "Gallery", description: "Explore the architecture, rooms, dining, facilities and people of the fictional GRAY MÜN hotel." };
export default function GalleryPage() {
  return (
    <main id="main" tabIndex={-1} className={s.page}>
      <PageIntro title="A closer look."><p>The spaces, materials and people that shape the GRAY MÜN concept. Choose a view to explore it in full screen.</p></PageIntro>
      <Gallery />
      <StayCta />
    </main>
  );
}
