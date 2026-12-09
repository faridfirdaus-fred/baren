import Link from "next/link";

import { legalLinks, site } from "@/content/baren";
import { externalLinkProps } from "@/lib/external-link";
import {
  DEFAULT_FOOTER_LINKS,
  type FooterLinkItem,
} from "@/lib/landing-content";
import type { SocialItemResolved } from "@/lib/links-content";
import { BrandLogo } from "./brand-logo";
import { BatikDivider } from "./batik-divider";
import {
  IconDiscord,
  IconGlobe,
  IconInstagram,
  IconMail,
  IconTiktok,
  IconYoutube,
} from "./icon";

export type SiteFooterProps = {
  brandName?: string;
  brandDescription?: string;
  contactEmail?: string;
  logoSrc?: string;
  socialLinks?: SocialItemResolved[] | null;
  navTitle?: string;
  links?: FooterLinkItem[];
  contactTitle?: string;
  tagline?: string;
};

export function SiteFooter({
  brandName = site.name,
  brandDescription = site.description,
  contactEmail = site.email,
  logoSrc = "/brand/baren-logo.webp",
  socialLinks,
  navTitle = "Jelajahi",
  links = DEFAULT_FOOTER_LINKS,
  contactTitle = "Kontak",
  tagline = "Dibuat dengan semangat Nusantara 🇮🇩",
}: SiteFooterProps) {
  const icons = {
    instagram: IconInstagram,
    youtube: IconYoutube,
    discord: IconDiscord,
    tiktok: IconTiktok,
    other: IconGlobe,
  };

  const listSocial = socialLinks && socialLinks.length > 0 ? socialLinks : [];

  return (
    <footer className="relative overflow-x-clip bg-[#2f180a] text-[#faf6ee]">
      {/* Pita Ornamen Batik Pemisah Atas */}
      <BatikDivider />

      <div className="container-baren py-12">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div
            className={`min-w-0 ${
              links.length > 0 ? "md:col-span-5" : "md:col-span-7"
            }`}
          >
            <div className="flex items-center gap-3">
              <BrandLogo src={logoSrc} size={42} />
              <span className="font-display text-2xl font-black uppercase tracking-wider text-[#faf6ee]">
                {brandName}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#faf6ee]/75">
              {brandDescription}
            </p>
            {listSocial.length > 0 && (
              <ul className="mt-5 flex flex-wrap items-center gap-3">
                {listSocial.map((s) => {
                  const Icon = icons[s.icon] ?? IconGlobe;
                  return (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        {...externalLinkProps(s.url)}
                        aria-label={s.label}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c83820] text-white shadow-md transition-transform hover:scale-110 hover:bg-[#a72d18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f59e0b]"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {links.length > 0 && (
            <nav aria-label="Navigasi bawah" className="min-w-0 md:col-span-4">
              <p className="mb-3.5 text-xs font-black uppercase tracking-wider text-[#f59e0b]">
                {navTitle}
              </p>
              <ul
                className={
                  links.length > 4
                    ? "grid grid-cols-2 gap-x-6 gap-y-2.5"
                    : "space-y-2.5"
                }
              >
                {links.map((l) => (
                  <li key={`${l.label}-${l.href}`}>
                    {l.href.startsWith("http") ? (
                      <a
                        href={l.href}
                        {...externalLinkProps(l.href)}
                        className="text-sm font-semibold text-[#faf6ee]/80 transition-colors hover:text-[#f59e0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f59e0b]"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        href={l.href}
                        className="text-sm font-semibold text-[#faf6ee]/80 transition-colors hover:text-[#f59e0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f59e0b]"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div
            className={`min-w-0 ${
              links.length > 0 ? "md:col-span-3" : "md:col-span-5"
            }`}
          >
            <p className="mb-3.5 text-xs font-black uppercase tracking-wider text-[#f59e0b]">
              {contactTitle}
            </p>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex max-w-full items-center gap-2 break-words text-sm font-medium text-[#faf6ee]/80 transition-colors hover:text-[#f59e0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f59e0b]"
            >
              <IconMail
                className="h-4 w-4 shrink-0 text-[#f59e0b]"
                aria-hidden="true"
              />
              {contactEmail}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#422310] pt-6 text-xs font-medium text-[#faf6ee]/60 sm:flex-row">
          <p>
            {"©"} 2026 {brandName}. Seluruh hak cipta dilindungi.
          </p>
          <p className="font-bold text-[#f59e0b]">{tagline}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="transition-colors hover:text-[#f59e0b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f59e0b]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
