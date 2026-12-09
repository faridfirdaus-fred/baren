export interface OrderedStep {
  id: number;
  step: number;
  sortOrder: number;
}

/**
 * Memindahkan langkah dari `fromIndex` ke `toIndex` lalu menyelaraskan ulang
 * `step` (mulai 1) dan `sortOrder` (mulai 0) secara imutabel.
 */
export function reorderSteps<T extends OrderedStep>(
  steps: readonly T[],
  fromIndex: number,
  toIndex: number,
): T[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= steps.length ||
    toIndex >= steps.length ||
    fromIndex === toIndex
  ) {
    return [...steps];
  }

  const next = [...steps];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);

  return next.map((item, index) => ({
    ...item,
    step: index + 1,
    sortOrder: index,
  }));
}

/**
 * Mengembalikan hanya langkah yang nilai `step` atau `sortOrder`-nya berubah
 * dibanding urutan sebelumnya agar permintaan pembaruan ke API tetap minimal.
 */
export function getChangedStepOrders<T extends OrderedStep>(
  previous: readonly T[],
  next: readonly T[],
): Array<{ id: number; step: number; sortOrder: number }> {
  const prevById = new Map(previous.map((item) => [item.id, item]));
  const changed: Array<{ id: number; step: number; sortOrder: number }> = [];

  for (const item of next) {
    const before = prevById.get(item.id);
    if (
      !before ||
      before.step !== item.step ||
      before.sortOrder !== item.sortOrder
    ) {
      changed.push({
        id: item.id,
        step: item.step,
        sortOrder: item.sortOrder,
      });
    }
  }

  return changed;
}
