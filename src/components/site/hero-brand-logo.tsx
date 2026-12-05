"use client";

import { useState } from "react";

import { displayBrandImageSrc } from "@/lib/brand-image";

export function HeroBrandLogo({ src, alt }: { src: string; alt: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imageSrc = displayBrandImageSrc(src, failedSrc);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imageSrc}
      width={512}
      height={384}
      fetchPriority="high"
      loading="eager"
      alt={alt}
      className="h-auto w-[clamp(220px,30vw,320px)] object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
      onError={() => setFailedSrc(src)}
    />
  );
}
