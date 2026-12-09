import assert from "node:assert/strict";
import test from "node:test";

import {
  appendVersionParam,
  buildSiteMetadata,
  DEFAULT_BRAND_LOGO_SRC,
} from "./branding-metadata.ts";

test("appendVersionParam menambahkan ?v atau &v hanya bila versi valid", () => {
  assert.equal(
    appendVersionParam("/api/assets/assets/logo.webp", 1733745000000),
    "/api/assets/assets/logo.webp?v=1733745000000",
  );
  assert.equal(
    appendVersionParam("/api/assets/assets/logo.webp?foo=1", 42),
    "/api/assets/assets/logo.webp?foo=1&v=42",
  );
  assert.equal(
    appendVersionParam("/brand/baren-logo.webp", null),
    "/brand/baren-logo.webp",
  );
  assert.equal(
    appendVersionParam("/brand/baren-logo.webp", 0),
    "/brand/baren-logo.webp",
  );
});

test("buildSiteMetadata mengikuti logo untuk icons, OpenGraph, dan Twitter", () => {
  const logoSrc = "/api/assets/assets/logo-baru.webp";
  const faviconUrl = appendVersionParam(logoSrc, 123456);
  const metadata = buildSiteMetadata(
    {
      brandName: "BAREN",
      tagline: "Party game lokal 2 vs 2",
      logoSrc,
      faviconUrl,
    },
    "https://baren.example.com",
  );

  assert.equal(metadata.title, "BAREN | Party Game Lokal 2 vs 2 Nusantara");
  assert.equal(metadata.description, "Party game lokal 2 vs 2");
  assert.deepEqual(metadata.icons, {
    icon: [{ url: "/api/assets/assets/logo-baru.webp?v=123456" }],
    shortcut: "/api/assets/assets/logo-baru.webp?v=123456",
    apple: "/api/assets/assets/logo-baru.webp?v=123456",
  });
  assert.deepEqual(metadata.openGraph?.images, [logoSrc]);
  assert.deepEqual(metadata.twitter?.images, [logoSrc]);
});

test("buildSiteMetadata fallback ke logo bawaan bila kosong", () => {
  const metadata = buildSiteMetadata({
    brandName: "BAREN",
    tagline: "Tagline",
    logoSrc: "",
    faviconUrl: "",
  });

  assert.deepEqual(metadata.icons, {
    icon: [{ url: DEFAULT_BRAND_LOGO_SRC }],
    shortcut: DEFAULT_BRAND_LOGO_SRC,
    apple: DEFAULT_BRAND_LOGO_SRC,
  });
  assert.deepEqual(metadata.openGraph?.images, [DEFAULT_BRAND_LOGO_SRC]);
});
