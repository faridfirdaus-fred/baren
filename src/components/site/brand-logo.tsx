"use client";

import Image from "next/image";
import { useState } from "react";

import { resolvePublicAssetUrl } from "@/lib/assets-url";
import { displayBrandImageSrc } from "@/lib/brand-image";

function isOptimizable(src: string): boolean {
  if (src.startsWith("/")) return true;
  try {
    const host = new URL(src).hostname.toLowerCase();
    return (
      host === "r2.dev" ||
      host.endsWith(".r2.dev") ||
      host === "r2.cloudflarestorage.com" ||
      host.endsWith(".r2.cloudflarestorage.com")
    );
  } catch {
    return false;
  }
}

/**
 * E5-2 — Logo brand yang tahan URL dinamis dari `site_settings`.
 * Lokal/R2 (sesuai `remotePatterns` E4-4) lewat next/image; host luar
 * yang tak dikenal memakai `<img>` biasa agar tidak 400 dari optimizer.
 * `alt=""` karena nama brand selalu tampil sebagai teks di sampingnya.
 */
export function BrandLogo({
  src,
  size,
  className = "",
}: {
  src: string;
  size: number;
  className?: string;
}) {
  const resolvedSrc = resolvePublicAssetUrl(src) || src;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const displaySrc = displayBrandImageSrc(resolvedSrc, failedSrc);

  if (isOptimizable(displaySrc)) {
    return (
      <Image
        key={displaySrc}
        src={displaySrc}
        alt=""
        width={size}
        height={size}
        className={`shrink-0 object-contain ${className}`}
        style={{ width: "auto", height: size, maxWidth: size * 3 }}
        unoptimized
        onError={() => setFailedSrc(resolvedSrc)}
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={displaySrc}
      src={displaySrc}
      alt=""
      width={size}
      height={size}
      style={{ width: "auto", height: size, maxWidth: size * 3 }}
      className={`shrink-0 object-contain ${className}`}
      onError={() => setFailedSrc(resolvedSrc)}
    />
  );
}
