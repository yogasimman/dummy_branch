import Image from "next/image";
import type { MediaAsset } from "@/lib/media";

/**
 * Wraps next/image with the site's one consistent photography treatment
 * (`.care-photo` in globals.css) and Unsplash's documented crop/quality
 * query params, applied here rather than baked into lib/media.ts so each
 * placement can request only the pixels it needs.
 */
export default function CareImage({
  asset,
  width,
  height,
  className = "",
  sizes,
  priority = false,
}: {
  asset: MediaAsset;
  width: number;
  height: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const src = `${asset.url}?q=80&w=${Math.round(width * 2)}&auto=format&fit=crop&crop=faces`;

  return (
    <Image
      src={src}
      alt={asset.alt}
      width={width}
      height={height}
      sizes={sizes ?? `${width}px`}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className={`care-photo ${className}`}
      style={asset.focus ? { objectPosition: asset.focus } : undefined}
    />
  );
}
