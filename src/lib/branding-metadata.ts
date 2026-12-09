import type { Metadata } from "next";

export const DEFAULT_BRAND_LOGO_SRC = "/brand/baren-logo.webp";
const DEFAULT_BASE_URL = "https://baren.fdiraf77.workers.dev";

export type BrandingMetadataInput = {
  brandName: string;
  tagline: string;
  logoSrc: string;
  faviconUrl: string;
};

/**
 * Tambahkan parameter versi (`?v=...`) untuk cache-busting favicon browser
 * saat admin mengganti logo.
 */
export function appendVersionParam(
  url: string,
  version?: number | null,
): string {
  if (!version || !Number.isFinite(version) || version <= 0) {
    return url;
  }
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}v=${Math.trunc(version)}`;
}

/**
 * Bangun objek Metadata Next.js yang dinamis mengikuti branding & logo aktif.
 */
export function buildSiteMetadata(
  branding: BrandingMetadataInput,
  baseUrl?: string,
): Metadata {
  const title = `${branding.brandName} | Party Game Lokal 2 vs 2 Nusantara`;
  const description = branding.tagline;
  const logoSrc = branding.logoSrc || DEFAULT_BRAND_LOGO_SRC;
  const iconUrl = branding.faviconUrl || logoSrc;

  return {
    title,
    description,
    metadataBase: new URL(baseUrl || DEFAULT_BASE_URL),
    openGraph: {
      type: "website",
      locale: "id_ID",
      title,
      description,
      images: [logoSrc],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [logoSrc],
    },
    icons: {
      icon: [{ url: iconUrl }],
      shortcut: iconUrl,
      apple: iconUrl,
    },
  };
}
