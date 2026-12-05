import assert from "node:assert/strict";
import test from "node:test";

import { displayBrandImageSrc } from "./brand-image.ts";

test("displayBrandImageSrc memakai sumber asli sampai gagal lalu fallback", () => {
  const source = "/api/assets/assets/logo.webp";

  assert.equal(displayBrandImageSrc(source, null), source);
  assert.equal(displayBrandImageSrc(source, source), "/brand/baren-logo.webp");
  assert.equal(
    displayBrandImageSrc(source, "/api/assets/logo-lain.webp"),
    source,
  );
});
