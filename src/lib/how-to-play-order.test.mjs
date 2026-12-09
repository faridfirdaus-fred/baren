import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { getChangedStepOrders, reorderSteps } from "./how-to-play-order.ts";

const sampleSteps = [
  { id: 10, step: 1, title: "Langkah A", sortOrder: 0 },
  { id: 20, step: 2, title: "Langkah B", sortOrder: 1 },
  { id: 30, step: 3, title: "Langkah C", sortOrder: 2 },
  { id: 40, step: 4, title: "Langkah D", sortOrder: 3 },
];

describe("how-to-play-order", () => {
  it("memindahkan langkah ke atas dan menyelaraskan ulang step serta sortOrder", () => {
    const result = reorderSteps(sampleSteps, 3, 1);

    assert.deepEqual(
      result.map((item) => ({
        id: item.id,
        step: item.step,
        sortOrder: item.sortOrder,
      })),
      [
        { id: 10, step: 1, sortOrder: 0 },
        { id: 40, step: 2, sortOrder: 1 },
        { id: 20, step: 3, sortOrder: 2 },
        { id: 30, step: 4, sortOrder: 3 },
      ],
    );
    // Pastikan array asal tidak termutasi.
    assert.deepEqual(
      sampleSteps.map((item) => item.id),
      [10, 20, 30, 40],
    );
  });

  it("memindahkan langkah ke bawah dengan benar", () => {
    const result = reorderSteps(sampleSteps, 0, 2);

    assert.deepEqual(
      result.map((item) => ({
        id: item.id,
        step: item.step,
        sortOrder: item.sortOrder,
      })),
      [
        { id: 20, step: 1, sortOrder: 0 },
        { id: 30, step: 2, sortOrder: 1 },
        { id: 10, step: 3, sortOrder: 2 },
        { id: 40, step: 4, sortOrder: 3 },
      ],
    );
  });

  it("mengembalikan salinan tanpa perubahan bila indeks sama atau di luar batas", () => {
    assert.deepEqual(reorderSteps(sampleSteps, 1, 1), sampleSteps);
    assert.deepEqual(reorderSteps(sampleSteps, -1, 2), sampleSteps);
    assert.deepEqual(reorderSteps(sampleSteps, 1, 99), sampleSteps);
  });

  it("hanya mengembalikan langkah yang step atau sortOrder-nya berubah", () => {
    const reordered = reorderSteps(sampleSteps, 1, 2);
    const changed = getChangedStepOrders(sampleSteps, reordered);

    assert.deepEqual(changed, [
      { id: 30, step: 2, sortOrder: 1 },
      { id: 20, step: 3, sortOrder: 2 },
    ]);
  });
});
