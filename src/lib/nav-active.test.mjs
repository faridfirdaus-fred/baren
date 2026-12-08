import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  extractSectionId,
  resolveActiveSectionId,
  resolveSubpageActiveHref,
} from "./nav-active.ts";

describe("nav-active", () => {
  it("mengekstrak id seksi dari href anchor", () => {
    assert.equal(extractSectionId("/#top"), "top");
    assert.equal(extractSectionId("/#tentang"), "tentang");
    assert.equal(extractSectionId("#komentar"), "komentar");
    assert.equal(extractSectionId("/berita"), null);
    assert.equal(extractSectionId("/#"), null);
  });

  it("memetakan sub-halaman ke item nav yang sesuai", () => {
    const items = [{ href: "/#top" }, { href: "/#berita" }, { href: "/#faq" }];
    assert.equal(resolveSubpageActiveHref("/", items), null);
    assert.equal(resolveSubpageActiveHref("/berita", items), "/#berita");
    assert.equal(
      resolveSubpageActiveHref("/berita/turnamen-baren", items),
      "/#berita",
    );
    assert.equal(resolveSubpageActiveHref("/faq", items), "/#faq");
    assert.equal(resolveSubpageActiveHref("/kebijakan-privasi", items), null);
  });

  it("mengembalikan top saat masih di atas seksi pertama", () => {
    const active = resolveActiveSectionId({
      sections: [
        { id: "tentang", top: 720 },
        { id: "fitur", top: 1400 },
      ],
      scrollY: 0,
      viewportHeight: 800,
      documentHeight: 3000,
    });
    assert.equal(active, "top");
  });

  it("memilih seksi terakhir yang sudah melewati garis aktivasi", () => {
    const active = resolveActiveSectionId({
      sections: [
        { id: "tentang", top: -420 },
        { id: "fitur", top: 88 },
        { id: "karakter", top: 640 },
      ],
      scrollY: 1100,
      viewportHeight: 800,
      documentHeight: 4000,
    });
    assert.equal(active, "fitur");
  });

  it("mengaktifkan seksi terakhir saat scroll mencapai dasar halaman", () => {
    const active = resolveActiveSectionId({
      sections: [
        { id: "tentang", top: -2200 },
        { id: "faq", top: -120 },
        { id: "komentar", top: 320 },
      ],
      scrollY: 2200,
      viewportHeight: 800,
      documentHeight: 3000,
    });
    assert.equal(active, "komentar");
  });

  it("tidak mengaktifkan seksi terakhir jika halaman pendek dan scrollY masih 0", () => {
    const active = resolveActiveSectionId({
      sections: [{ id: "tentang", top: 400 }],
      scrollY: 0,
      viewportHeight: 900,
      documentHeight: 850,
    });
    assert.equal(active, "top");
  });
});
