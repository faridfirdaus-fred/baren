export const DEFAULT_BRAND_LOGO = "/brand/baren-logo.webp";

export function displayBrandImageSrc(
  src: string,
  failedSrc: string | null,
): string {
  return failedSrc === src ? DEFAULT_BRAND_LOGO : src;
}
