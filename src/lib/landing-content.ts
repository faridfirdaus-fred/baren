import type { SettingsBranding } from "./api/settings";
import { isEmail } from "./validation/email.ts";

export function resolveGameFeaturesCopy(
  settings: SettingsBranding | null | undefined,
) {
  return {
    eyebrow: settings?.featuresEyebrow ?? null,
    title: settings?.featuresTitle ?? null,
    emptyMessage: settings?.featuresEmptyMessage ?? null,
  };
}

export function resolveGalleryCopy(
  settings: SettingsBranding | null | undefined,
) {
  return {
    eyebrow: settings?.galleryEyebrow ?? null,
    title: settings?.galleryTitle ?? null,
    description: settings?.galleryDescription ?? null,
    emptyTitle: settings?.galleryEmptyTitle ?? null,
    emptyMessage: settings?.galleryEmptyMessage ?? null,
  };
}

export function resolveNewsCopy(settings: SettingsBranding | null | undefined) {
  return {
    title: settings?.newsTitle ?? null,
    ctaLabel: settings?.newsCtaLabel ?? null,
  };
}

export function resolveFaqCopy(settings: SettingsBranding | null | undefined) {
  return {
    eyebrow: settings?.faqEyebrow ?? null,
    title: settings?.faqTitle ?? null,
  };
}

export function resolveHowToPlayCopy(
  settings: SettingsBranding | null | undefined,
) {
  return {
    title: settings?.howToPlayTitle ?? null,
  };
}

export function resolveCommentsCopy(
  settings: SettingsBranding | null | undefined,
) {
  return {
    title: settings?.commentsTitle ?? null,
    loginPrompt: settings?.commentsLoginPrompt ?? null,
    emptyMessage: settings?.commentsEmptyMessage ?? null,
    submitLabel: settings?.commentsSubmitLabel ?? null,
    submitError: settings?.commentsSubmitError ?? null,
  };
}

export type FooterLinkItem = {
  label: string;
  href: string;
};

export const DEFAULT_FOOTER_LINKS: FooterLinkItem[] = [
  { label: "Tentang", href: "/#tentang" },
  { label: "Fitur", href: "/#fitur" },
  { label: "Galeri", href: "/#galeri" },
  { label: "Berita", href: "/#berita" },
];

export function parseFooterLinks(
  raw: string | null | undefined,
): FooterLinkItem[] | null {
  if (!raw || !raw.trim()) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    const valid = parsed
      .filter(
        (item): item is FooterLinkItem =>
          typeof item === "object" &&
          item !== null &&
          typeof (item as FooterLinkItem).label === "string" &&
          typeof (item as FooterLinkItem).href === "string" &&
          (item as FooterLinkItem).label.trim().length > 0 &&
          (item as FooterLinkItem).href.trim().length > 0 &&
          !/^javascript:/i.test((item as FooterLinkItem).href.trim()),
      )
      .map((item) => ({
        label: item.label.trim(),
        href: item.href.trim(),
      }));
    return valid;
  } catch {
    return null;
  }
}

export function resolveFooterCopy(
  settings: SettingsBranding | null | undefined,
) {
  const parsedLinks = parseFooterLinks(settings?.footerLinks);
  return {
    navTitle: settings?.footerNavTitle?.trim() || "Jelajahi",
    links: parsedLinks ?? DEFAULT_FOOTER_LINKS,
    contactTitle: settings?.footerContactTitle?.trim() || "Kontak",
    tagline:
      settings?.footerTagline?.trim() || "Dibuat dengan semangat Nusantara 🇮🇩",
  };
}

export function resolveContactCopy(
  settings: SettingsBranding | null | undefined,
) {
  const email = settings?.emailKontak?.trim() ?? null;
  return {
    eyebrow: settings?.contactEyebrow ?? null,
    title: settings?.contactTitle ?? null,
    description: settings?.contactDescription ?? null,
    emailLabel: settings?.contactEmailLabel ?? null,
    contactEmail: isEmail(email) ? email : null,
    socialTitle: settings?.contactSocialTitle ?? null,
    socialEmptyMessage: settings?.contactSocialEmptyMessage ?? null,
  };
}
