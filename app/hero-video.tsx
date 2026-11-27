"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import styles from "./hero.module.css";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(onChange: () => void) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}
function prefersReducedMotion() { return window.matchMedia(motionQuery).matches; }

export function HeroVideo({ src, poster }: { src: string; poster?: string }) {
  const reducedMotion = useSyncExternalStore(subscribeMotion, prefersReducedMotion, () => true);
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  // Keep the server-rendered poster, with no video request, for reduced motion.
  if (reducedMotion || failed) return null;

  function toggle() {
    if (!video.current) return;
    if (video.current.paused) {
      void video.current.play().catch(() => setPlaying(false));
    } else {
      video.current.pause();
    }
  }

  return (
    <>
      <video ref={video} id="hero-video" className={`${styles.video} ${hasPlayed ? styles.visible : ""}`}
        src={src} poster={poster} autoPlay muted loop playsInline preload="none" aria-hidden="true"
        onPlaying={() => { setHasPlayed(true); setPlaying(true); }}
        onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      <button type="button" className={styles.motionControl} aria-controls="hero-video" onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}>
        {playing ? "Pause motion" : "Play motion"}
      </button>
    </>
  );
}
