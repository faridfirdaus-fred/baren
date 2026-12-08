export type SectionMetric = {
  id: string;
  top: number;
};

export const DEFAULT_NAV_SECTION_ID = "top";

/**
 * Header publik berukuran h-20 (80px) dan anchor memakai scroll-margin-top 5.5rem (88px).
 * Offset 140px berada aman di bawah titik berhenti anchor sehingga klik menu langsung aktif.
 */
export const NAV_ACTIVATION_OFFSET_PX = 140;

export function extractSectionId(href: string): string | null {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return null;
  const id = href.slice(hashIndex + 1).trim();
  return id.length > 0 ? id : null;
}

export function resolveSubpageActiveHref(
  pathname: string,
  items: readonly { href: string }[],
): string | null {
  if (!pathname || pathname === "/") return null;

  for (const item of items) {
    const id = extractSectionId(item.href);
    if (!id || id === DEFAULT_NAV_SECTION_ID) continue;
    const prefix = `/${id}`;
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      return item.href;
    }
  }

  return null;
}

export function resolveActiveSectionId({
  sections,
  activationOffset = NAV_ACTIVATION_OFFSET_PX,
  scrollY,
  viewportHeight,
  documentHeight,
  defaultId = DEFAULT_NAV_SECTION_ID,
}: {
  sections: readonly SectionMetric[];
  activationOffset?: number;
  scrollY: number;
  viewportHeight: number;
  documentHeight: number;
  defaultId?: string;
}): string {
  if (sections.length === 0) return defaultId;

  const ordered = [...sections].sort((a, b) => a.top - b.top);

  const isAtBottom =
    scrollY > 0 &&
    documentHeight > viewportHeight &&
    scrollY + viewportHeight >= documentHeight - 16;

  if (isAtBottom) {
    return ordered[ordered.length - 1].id;
  }

  let activeId = defaultId;
  for (const section of ordered) {
    if (section.top <= activationOffset) {
      activeId = section.id;
    } else {
      break;
    }
  }

  return activeId;
}
