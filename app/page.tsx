import { AssetImage } from "@/components/asset-image";
import { ButtonLink } from "@/components/button-link";

// Foundation preview only. The full editorial homepage belongs to M3.
export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero-preview" aria-labelledby="hero-title">
        <AssetImage id="H01" sizes="100vw" priority decorative className="hero-media" />
        <div className="hero-copy page-width">
          <h1 id="hero-title">Stay on<br />your terms.</h1>
          <p>Space to settle. Room to be yourself.</p>
        </div>
      </section>
      <section className="foundation-note page-width" id="preview" aria-labelledby="preview-title">
        <div>
          <h2 id="preview-title">A considered beginning.</h2>
          <p>A quiet city retreat, shaped around comfort, privacy and your own pace.</p>
        </div>
        <div>
          <p>This is a foundation preview of a fictional hotel. Room pages and demo stay selection will follow in the approved milestones.</p>
          <ButtonLink href="#hero-title" variant="outline">Back to the preview</ButtonLink>
        </div>
      </section>
    </main>
  );
}
