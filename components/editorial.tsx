import Link from "next/link";
import type { ReactNode } from "react";
import { AssetImage } from "./asset-image";
import { ButtonLink } from "./button-link";
import type { AssetId } from "@/data/assets";
import styles from "./editorial.module.css";

export { styles as editorialStyles };

export function PageIntro({ title, children, parent }: { title: string; children: ReactNode; parent?: { href: string; label: string } }) {
  return (
    <header className={`${styles.intro} page-width`}>
      {parent && <Link href={parent.href} className={styles.backLink}>{parent.label}</Link>}
      <div className={styles.introRow}><h1>{title}</h1><div className={styles.introCopy}>{children}</div></div>
    </header>
  );
}

export function EditorialFeature({ image, title, children, reverse = false, detail, detailCaption }: {
  image: AssetId; title: string; children: ReactNode; reverse?: boolean; detail?: AssetId; detailCaption?: string;
}) {
  return (
    <section className={`${styles.feature} ${reverse ? styles.reverse : ""} page-width`}>
      <div className={styles.featureMedia}>
        <AssetImage id={image} sizes="(max-width: 48rem) 100vw, 54vw" />
        {detail && <figure className={styles.detail}><AssetImage id={detail} sizes="(max-width: 48rem) 70vw, 30vw" /><figcaption>{detailCaption}</figcaption></figure>}
      </div>
      <div className={styles.featureCopy}><h2>{title}</h2>{children}</div>
    </section>
  );
}

export function StayCta() {
  return (
    <section className={`${styles.stayCta} page-width`}>
      <div><h2>Find your kind of stay.</h2><p>Three room categories. A little more room to be yourself.</p></div>
      <ButtonLink href="/#stay-search">Find a stay</ButtonLink>
    </section>
  );
}
