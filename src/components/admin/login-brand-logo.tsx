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

export function LoginBrandLogo({
  src,
  alt,
  className = "",
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const resolvedSrc = resolvePublicAssetUrl(src) || src;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const displaySrc = displayBrandImageSrc(resolvedSrc, failedSrc);

  if (isOptimizable(displaySrc)) {
    return (
      <Image
        key={displaySrc}
        src={displaySrc}
        alt={alt}
        width={512}
        height={384}
        priority={priority}
        sizes={sizes}
        unoptimized
        className={className}
        onError={() => setFailedSrc(resolvedSrc)}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={displaySrc}
      src={displaySrc}
      alt={alt}
      width={512}
      height={384}
      className={className}
      onError={() => setFailedSrc(resolvedSrc)}
    />
  );
}
