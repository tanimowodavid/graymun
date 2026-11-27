import Image from "next/image";
import { assets, type AssetId } from "@/data/assets";

type AssetImageProps = {
  id: AssetId;
  sizes: string;
  priority?: boolean;
  decorative?: boolean;
  className?: string;
};

export function AssetImage({ id, sizes, priority = false, decorative = false, className = "" }: AssetImageProps) {
  const asset = assets[id];
  return (
    <div data-asset-id={id} className={`asset-frame ${className}`} style={{ aspectRatio: asset.aspectRatio }}>
      {asset.ready ? (
        <Image src={asset.url} alt={decorative ? "" : asset.alt} fill sizes={sizes} priority={priority} className="asset-photo" />
      ) : (
        <div className="asset-placeholder" role={decorative ? undefined : "img"}
          aria-label={decorative ? undefined : `Photograph pending: ${asset.alt}`} aria-hidden={decorative || undefined}>
          {process.env.NODE_ENV === "development" && (
            <span className="asset-label">{asset.id} / {asset.url.split("/").at(-1)}</span>
          )}
        </div>
      )}
    </div>
  );
}
