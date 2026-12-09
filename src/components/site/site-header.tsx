"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cta, nav, site } from "@/content/baren";
import {
  DEFAULT_NAV_SECTION_ID,
  extractSectionId,
  resolveActiveSectionId,
  resolveSubpageActiveHref,
} from "@/lib/nav-active";
import type { SectionMetric } from "@/lib/nav-active";
import { BrandLogo } from "./brand-logo";
import { IconArrowUpRight, IconChevronDown, IconClose, IconMenu } from "./icon";

export type SiteHeaderProps = {
  brandName?: string;
  logoSrc?: string;
  accountSlot?: ReactNode;
};

/**
 * E5-1/E5-3/E5-4/E12-6 — Header publik Nusantara.
 * Fixed h-20, transparan di atas hero beranda → solid saat scroll (>24px),
 * menu mobile terbuka, atau saat berada di sub-halaman (/berita, /faq, dll.).
 */
export function SiteHeader({
  brandName = site.name,
  logoSrc = "/brand/baren-logo.webp",
  accountSlot,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>(
    DEFAULT_NAV_SECTION_ID,
  );
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = nav
      .map((item) => extractSectionId(item.href))
      .filter((id): id is string =>
        Boolean(id && id !== DEFAULT_NAV_SECTION_ID),
      );

    let rafId: number | null = null;

    const updateActive = () => {
      rafId = null;
      const sections: SectionMetric[] = [];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          sections.push({ id, top: el.getBoundingClientRect().top });
        }
      }

      const nextId = resolveActiveSectionId({
        sections,
        scrollY: window.scrollY,
        viewportHeight: window.innerHeight,
        documentHeight: document.documentElement.scrollHeight,
      });

      setActiveSectionId((prev) => (prev === nextId ? prev : nextId));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    menuRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const isSolid = scrolled || menuOpen || pathname !== "/";
  const activeHref =
    pathname === "/"
      ? `/#${activeSectionId}`
      : resolveSubpageActiveHref(pathname, nav);

  const handleNavClick = (href: string, shouldCloseMenu = false) => {
    if (shouldCloseMenu) closeMenu();
    if (pathname !== "/") return;
    const id = extractSectionId(href);
    if (id) setActiveSectionId(id);
  };

  const linkBaseCls =
    "relative flex items-center gap-1 px-3 py-1.5 rounded-full text-xs lg:text-[13px] font-bold uppercase tracking-[0.08em] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f59e0b]";
  const linkActiveCls =
    "bg-[#f59e0b]/15 text-[#f59e0b] ring-1 ring-[#f59e0b]/45";
  const linkInactiveCls =
    "text-[#faf6ee] hover:text-[#f59e0b] hover:bg-white/5";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-20 transition-all duration-300 ${
        isSolid
          ? "border-b border-[#422310] bg-[#2f180a]/95 shadow-lg backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="container-baren flex h-full items-center justify-between gap-4 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <Link
          href="/#top"
          className="flex min-w-0 items-center gap-3 justify-self-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
          aria-label={`${brandName} — kembali ke atas`}
        >
          <BrandLogo src={logoSrc} size={32} className="shrink-0" />
          <span className="truncate font-display text-xl font-black uppercase tracking-wider text-sand sm:text-2xl">
            {brandName}
          </span>
        </Link>
        <nav
          aria-label="Navigasi utama"
          className="hidden justify-self-center md:block"
        >
          <ul className="flex items-center gap-0.5 lg:gap-1">
            {nav.map((n) => {
              const isActive = activeHref === n.href;
              return (
                <li key={n.label}>
                  <a
                    href={n.href}
                    onClick={() => handleNavClick(n.href)}
                    aria-current={
                      isActive
                        ? pathname === "/"
                          ? "location"
                          : "page"
                        : undefined
                    }
                    data-active={isActive ? "true" : undefined}
                    className={`${linkBaseCls} ${
                      isActive ? linkActiveCls : linkInactiveCls
                    }`}
                    target={n.external ? "_blank" : undefined}
                    rel={n.external ? "noopener noreferrer" : undefined}
                  >
                    {n.label}
                    {n.external ? (
                      <IconArrowUpRight
                        className="h-3 w-3"
                        aria-hidden="true"
                      />
                    ) : n.hasMenu ? (
                      <IconChevronDown className="h-3 w-3" aria-hidden="true" />
                    ) : null}
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-[#f59e0b]"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-3 justify-self-end">
          {accountSlot ?? (
            <Link
              href="/#wishlist"
              className="hidden rounded-none bg-ember-700 px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-sand transition-colors hover:bg-ember-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember md:inline-flex"
            >
              {cta.login}
            </Link>
          )}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="menu-seluler"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            className="flex h-10 w-10 items-center justify-center rounded-none text-sand transition-colors hover:bg-ink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember md:hidden"
          >
            {menuOpen ? (
              <IconClose className="h-6 w-6" aria-hidden="true" />
            ) : (
              <IconMenu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div
          ref={menuRef}
          id="menu-seluler"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          tabIndex={-1}
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-ink-700 bg-ink focus:outline-none md:hidden"
        >
          <div className="container-baren py-6">
            <ul className="flex flex-col gap-1">
              {nav.map((n) => {
                const isActive = activeHref === n.href;
                return (
                  <li key={n.label}>
                    <a
                      href={n.href}
                      onClick={() => handleNavClick(n.href, true)}
                      aria-current={
                        isActive
                          ? pathname === "/"
                            ? "location"
                            : "page"
                          : undefined
                      }
                      data-active={isActive ? "true" : undefined}
                      target={n.external ? "_blank" : undefined}
                      rel={n.external ? "noopener noreferrer" : undefined}
                      className={`block border-l-2 py-3 pl-3 text-sm font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember ${
                        isActive
                          ? "border-[#f59e0b] bg-[#f59e0b]/10 text-[#f59e0b]"
                          : "border-transparent text-sand hover:text-ember"
                      }`}
                    >
                      {n.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4" onClick={closeMenu}>
              {accountSlot ?? (
                <Link
                  href="/#wishlist"
                  className="inline-flex w-full items-center justify-center rounded-none bg-ember-700 px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-sand transition-colors hover:bg-ember-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
                >
                  {cta.login}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
