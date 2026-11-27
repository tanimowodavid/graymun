import { AssetImage } from "@/components/asset-image";
import { assets } from "@/data/assets";
import { heroVideo } from "@/data/hero-media";
import { HeroVideo } from "./hero-video";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={`hero-preview ${styles.hero}`} aria-labelledby="hero-title">
      <AssetImage id="H01" sizes="100vw" priority decorative className="hero-media" />
      {heroVideo.ready && <HeroVideo src={heroVideo.src} poster={assets.H01.ready ? assets.H01.url : undefined} />}
      <div className={`hero-copy page-width ${styles.copy}`}>
        <h1 id="hero-title">Stay on<br />your terms.</h1>
        <p>Space to settle. Room to be yourself.</p>
      </div>
    </section>
  );
}
