"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  GripVertical,
  Info,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { AssetUploader } from "./asset-uploader";
import { Skeleton } from "@/components/ui/skeleton";
import { adminButtonClass } from "./button-styles";
import {
  adminInputClass,
  adminTextareaClass,
  adminLabelClass,
  adminErrorClass,
} from "./form-styles";
import { DeleteConfirmDialog } from "./delete-confirm-dialog";
import { AdminFormModal } from "./admin-form-modal";
import { Toast } from "./toast";
import type { UploadedAsset } from "@/lib/assets-client";
import { resolvePublicAssetUrl } from "@/lib/assets-url";
import { DEFAULT_HOW_TO_PLAY_STEPS } from "@/lib/how-to-play-defaults";
import { getChangedStepOrders, reorderSteps } from "@/lib/how-to-play-order";

interface HowToPlayStep {
  id: number;
  step: number;
  title: string;
  description: string | null;
  mediaUrl: string | null;
  sortOrder: number;
}

interface StepFormData {
  step: number;
  title: string;
  description: string;
  mediaUrl: string;
  sortOrder: number;
}

interface ApiResponse {
  ok: boolean;
  data?: { steps: HowToPlayStep[]; videoUrl: string | null };
  message?: string;
  fields?: Record<string, string[]>;
}

interface DeleteTarget {
  id: number | null;
  defaultIndex: number | null;
  title: string;
}

export function HowToPlayManager() {
  const [steps, setSteps] = useState<HowToPlayStep[]>([]);
  const [videoUrl, setVideoUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stepForm, setStepForm] = useState<StepFormData>({
    step: 1,
    title: "",
    description: "",
    mediaUrl: "",
    sortOrder: 0,
  });
  const [editingStepId, setEditingStepId] = useState<number | null>(null);
  const [editingDefaultIndex, setEditingDefaultIndex] = useState<number | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);
  const [reordering, setReordering] = useState(false);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const isUsingDefaults = steps.length === 0;
  const displayedSteps: HowToPlayStep[] = isUsingDefaults
    ? [...DEFAULT_HOW_TO_PLAY_STEPS]
    : steps;

  const postStep = async (payload: StepFormData): Promise<ApiResponse> => {
    const res = await fetch("/api/how-to-play/steps", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = (await res.json()) as ApiResponse;
    if (!res.ok || !json.ok) {
      return {
        ok: false,
        message: json.message || "Gagal menyimpan langkah",
        fields: json.fields,
      };
    }
    return json;
  };

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/how-to-play", { cache: "no-store" });
      const json = (await res.json()) as ApiResponse;
      if (!res.ok || !json.ok) {
        setError(json.message || "Gagal memuat cara bermain");
        return;
      }
      const loaded = (json.data?.steps || []).sort(
        (a, b) => a.sortOrder - b.sortOrder || a.step - b.step,
      );
      setSteps(loaded);
      setVideoUrl(json.data?.videoUrl || "");
      if (editingStepId === null && editingDefaultIndex === null) {
        const count =
          loaded.length > 0 ? loaded.length : DEFAULT_HOW_TO_PLAY_STEPS.length;
        setStepForm((prev) => ({
          ...prev,
          step: count + 1,
          sortOrder: count,
        }));
      }
    } catch (err) {
      setError("Gagal memuat cara bermain");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const closeModal = (count = displayedSteps.length) => {
    setIsModalOpen(false);
    setStepForm({
      step: count + 1,
      title: "",
      description: "",
      mediaUrl: "",
      sortOrder: count,
    });
    setEditingStepId(null);
    setEditingDefaultIndex(null);
    setFormErrors({});
  };

  const startCreateStep = () => {
    setStepForm({
      step: displayedSteps.length + 1,
      title: "",
      description: "",
      mediaUrl: "",
      sortOrder: displayedSteps.length,
    });
    setEditingStepId(null);
    setEditingDefaultIndex(null);
    setFormErrors({});
    setIsModalOpen(true);
  };

  const isEditing = editingStepId !== null || editingDefaultIndex !== null;

  const handleStepSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});
    setSubmitting(true);

    try {
      if (isUsingDefaults) {
        const payload: StepFormData = {
          ...stepForm,
          step: Math.max(1, stepForm.step || 1),
          sortOrder:
            editingDefaultIndex !== null
              ? editingDefaultIndex
              : DEFAULT_HOW_TO_PLAY_STEPS.length,
        };

        // Simpan langkah yang sedang diedit/ditambah terlebih dahulu agar validasi
        // gagal tidak meninggalkan data parsial di database.
        const primary = await postStep(payload);
        if (!primary.ok) {
          if (primary.fields) {
            setFormErrors(primary.fields);
          } else {
            setToast({
              message: primary.message || "Gagal menyimpan langkah",
              type: "error",
            });
          }
          return;
        }

        // Lalu simpan langkah bawaan lainnya agar urutan di landing tetap utuh.
        for (const [idx, seed] of DEFAULT_HOW_TO_PLAY_STEPS.entries()) {
          if (idx === editingDefaultIndex) continue;
          const res = await postStep({
            step: seed.step,
            title: seed.title,
            description: seed.description,
            mediaUrl: seed.mediaUrl,
            sortOrder: idx,
          });
          if (!res.ok) {
            setToast({
              message: res.message || "Sebagian langkah bawaan gagal disimpan",
              type: "error",
            });
            await loadData();
            return;
          }
        }

        setToast({
          message:
            editingDefaultIndex !== null
              ? "Langkah diperbarui"
              : "Langkah ditambahkan",
          type: "success",
        });
        closeModal(
          DEFAULT_HOW_TO_PLAY_STEPS.length +
            (editingDefaultIndex !== null ? 0 : 1),
        );
        await loadData();
        return;
      }

      const url = editingStepId
        ? `/api/how-to-play/steps/${editingStepId}`
        : "/api/how-to-play/steps";
      const method = editingStepId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...stepForm,
          step: Math.max(1, stepForm.step || 1),
          sortOrder: editingStepId ? stepForm.sortOrder : stepForm.step - 1,
        }),
      });
      const json = (await res.json()) as ApiResponse;

      if (!res.ok || !json.ok) {
        if (json.fields) {
          setFormErrors(json.fields);
        } else {
          setToast({
            message: json.message || "Gagal menyimpan langkah",
            type: "error",
          });
        }
        return;
      }

      setToast({
        message: editingStepId ? "Langkah diperbarui" : "Langkah ditambahkan",
        type: "success",
      });
      closeModal(steps.length + (editingStepId ? 0 : 1));
      await loadData();
    } catch (err) {
      setToast({ message: "Gagal menyimpan langkah", type: "error" });
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditStep = (item: HowToPlayStep, index: number) => {
    setStepForm({
      step: item.step,
      title: item.title,
      description: item.description || "",
      mediaUrl: item.mediaUrl || "",
      sortOrder: item.sortOrder,
    });
    if (isUsingDefaults) {
      setEditingStepId(null);
      setEditingDefaultIndex(index);
    } else {
      setEditingStepId(item.id);
      setEditingDefaultIndex(null);
    }
    setFormErrors({});
    setIsModalOpen(true);
  };

  const persistReorder = async (fromIdx: number, toIdx: number) => {
    if (
      submitting ||
      reordering ||
      fromIdx === toIdx ||
      fromIdx < 0 ||
      toIdx < 0 ||
      fromIdx >= displayedSteps.length ||
      toIdx >= displayedSteps.length
    ) {
      return;
    }

    const previous = displayedSteps;
    const next = reorderSteps(previous, fromIdx, toIdx);

    if (isUsingDefaults) {
      setSubmitting(true);
      setReordering(true);
      try {
        for (const s of next) {
          const res = await postStep({
            step: s.step,
            title: s.title,
            description: s.description || "",
            mediaUrl: s.mediaUrl || "",
            sortOrder: s.sortOrder,
          });
          if (!res.ok) {
            setToast({
              message: res.message || "Gagal mengubah urutan langkah",
              type: "error",
            });
            await loadData();
            return;
          }
        }
        setToast({ message: "Urutan langkah diperbarui", type: "success" });
        await loadData();
      } catch {
        setToast({ message: "Gagal mengubah urutan langkah", type: "error" });
      } finally {
        setSubmitting(false);
        setReordering(false);
      }
      return;
    }

    const changed = getChangedStepOrders(previous, next);
    if (changed.length === 0) return;

    setSteps(next);
    setReordering(true);
    try {
      const results = await Promise.all(
        changed.map(async (item) => {
          const res = await fetch(`/api/how-to-play/steps/${item.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              step: item.step,
              sortOrder: item.sortOrder,
            }),
          });
          const json = (await res.json()) as ApiResponse;
          return res.ok && json.ok;
        }),
      );
      if (results.some((ok) => !ok)) {
        setSteps(previous);
        setToast({ message: "Gagal mengubah urutan langkah", type: "error" });
        await loadData();
        return;
      }
      setToast({ message: "Urutan langkah diperbarui", type: "success" });
      await loadData();
    } catch {
      setSteps(previous);
      setToast({ message: "Gagal mengubah urutan langkah", type: "error" });
      await loadData();
    } finally {
      setReordering(false);
    }
  };

  const moveStep = async (idx: number, dir: "up" | "down") => {
    const target = dir === "up" ? idx - 1 : idx + 1;
    await persistReorder(idx, target);
  };

  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    idx: number,
    stepKey: string,
  ) => {
    if (submitting || reordering || displayedSteps.length <= 1) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", stepKey);
    setDraggedIdx(idx);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, idx: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (draggedIdx !== null && draggedIdx !== idx && dragOverIdx !== idx) {
      setDragOverIdx(idx);
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>, idx: number) => {
    if (
      dragOverIdx === idx &&
      !e.currentTarget.contains(e.relatedTarget as Node | null)
    ) {
      setDragOverIdx(null);
    }
  };

  const handleDrop = async (
    e: React.DragEvent<HTMLDivElement>,
    dropIdx: number,
  ) => {
    e.preventDefault();
    const fromIdx = draggedIdx;
    setDraggedIdx(null);
    setDragOverIdx(null);
    if (fromIdx === null || fromIdx === dropIdx) return;
    await persistReorder(fromIdx, dropIdx);
  };

  const handleDragEnd = () => {
    setDraggedIdx(null);
    setDragOverIdx(null);
  };

  const handleDeleteStep = async () => {
    if (!deleteTarget) return;
    setSubmitting(true);
    try {
      if (deleteTarget.defaultIndex !== null) {
        const remaining = DEFAULT_HOW_TO_PLAY_STEPS.filter(
          (_, idx) => idx !== deleteTarget.defaultIndex,
        );
        for (const [i, s] of remaining.entries()) {
          const res = await postStep({
            step: i + 1,
            title: s.title,
            description: s.description,
            mediaUrl: s.mediaUrl,
            sortOrder: i,
          });
          if (!res.ok) {
            setToast({
              message: res.message || "Gagal menghapus langkah",
              type: "error",
            });
            await loadData();
            return;
          }
        }
        setToast({ message: "Langkah dihapus", type: "success" });
        if (editingDefaultIndex === deleteTarget.defaultIndex) closeModal();
        await loadData();
        return;
      }

      if (deleteTarget.id === null) return;
      const res = await fetch(`/api/how-to-play/steps/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const json = (await res.json()) as ApiResponse;
      if (!res.ok || !json.ok) {
        setToast({
          message: json.message || "Gagal menghapus langkah",
          type: "error",
        });
        return;
      }
      setToast({ message: "Langkah dihapus", type: "success" });
      if (editingStepId === deleteTarget.id) closeModal();
      await loadData();
    } catch (err) {
      setToast({ message: "Gagal menghapus langkah", type: "error" });
      console.error(err);
    } finally {
      setSubmitting(false);
      setDeleteTarget(null);
    }
  };

  const handleVideoUploaded = (asset: UploadedAsset) => {
    setVideoUrl(asset.publicUrl);
    setToast({
      message: "Video diunggah. Klik Simpan Video untuk menerapkan.",
      type: "success",
    });
  };

  const handleStepMediaUploaded = (asset: UploadedAsset) => {
    setStepForm((prev) => ({ ...prev, mediaUrl: asset.publicUrl }));
    setToast({
      message: "Gambar langkah diunggah. Klik Simpan untuk menerapkan.",
      type: "success",
    });
  };

  const handleVideoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/how-to-play/video", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoUrl }),
      });
      const json = (await res.json()) as ApiResponse;
      if (!json.ok) {
        setToast({
          message: json.message || "Gagal menyimpan video",
          type: "error",
        });
        return;
      }
      setToast({ message: "Video panduan berhasil disimpan", type: "success" });
      await loadData();
    } catch (err) {
      setToast({ message: "Gagal menyimpan video", type: "error" });
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div
        className="space-y-6"
        role="status"
        aria-label="Memuat data cara bermain"
      >
        <Skeleton className="h-36 w-full rounded-2xl" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error}
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            Cara Bermain
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Atur video demo gameplay dan urutan langkah panduan bermain BAREN.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <a
            href="/#cara-main"
            target="_blank"
            rel="noopener noreferrer"
            className={adminButtonClass("secondary", "md")}
          >
            <ExternalLink className="h-4 w-4 text-zinc-400" />
            <span>Lihat di Beranda</span>
          </a>
          <button
            type="button"
            onClick={startCreateStep}
            className={adminButtonClass("primary", "md")}
          >
            <Plus className="h-4 w-4" />
            <span>Langkah Baru</span>
          </button>
        </div>
      </header>

      {/* Kartu Ringkas Video Demo */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <h2 className="text-sm font-bold text-zinc-900">
              Video Demo Gameplay (Opsional)
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Unggah cuplikan MP4 singkat (maks. 50 MB). Jika kosong, beranda
              menampilkan cuplikan ilustrasi arena BAREN.
            </p>
          </div>
          <form
            onSubmit={handleVideoSubmit}
            className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center lg:max-w-xl"
          >
            <div className="flex-1">
              <AssetUploader
                purpose="how-to-play-video"
                onUploaded={handleVideoUploaded}
                disabled={submitting}
              />
            </div>
            {videoUrl ? (
              <button
                type="submit"
                disabled={submitting}
                className={adminButtonClass("primary", "md", "shrink-0")}
              >
                {submitting ? "Menyimpan..." : "Simpan Video"}
              </button>
            ) : null}
          </form>
        </div>
      </section>

      {/* Daftar Langkah Bermain */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Daftar Langkah ({displayedSteps.length})
            </h2>
            {displayedSteps.length > 1 && (
              <span className="text-xs text-zinc-400">
                {reordering
                  ? "• Menyimpan urutan..."
                  : "• Tahan dan seret kartu untuk mengubah urutan"}
              </span>
            )}
          </div>
          {isUsingDefaults && (
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-700 ring-1 ring-amber-200/80">
              Menggunakan langkah bawaan beranda
            </span>
          )}
        </div>

        {isUsingDefaults && (
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <p>
              Saat ini beranda menampilkan 4 langkah bawaan. Klik langkah mana
              saja untuk langsung mengedit, tahan dan seret untuk mengubah
              urutan, atau hapus — perubahan otomatis disimpan ke database.
            </p>
          </div>
        )}

        {displayedSteps.map((item, idx) => {
          const stepKey = isUsingDefaults ? `default-${idx}` : String(item.id);
          const isSelected =
            isModalOpen &&
            (isUsingDefaults
              ? editingDefaultIndex === idx
              : editingStepId === item.id);
          const canDrag =
            displayedSteps.length > 1 && !submitting && !reordering;
          const isDragging = draggedIdx === idx;
          const isDropTarget =
            dragOverIdx === idx && draggedIdx !== null && draggedIdx !== idx;
          const dropPosition =
            isDropTarget && draggedIdx !== null
              ? draggedIdx > idx
                ? "above"
                : "below"
              : null;
          return (
            <div
              key={stepKey}
              draggable={canDrag}
              onDragStart={(e) => handleDragStart(e, idx, stepKey)}
              onDragOver={(e) => handleDragOver(e, idx)}
              onDragLeave={(e) => handleDragLeave(e, idx)}
              onDrop={(e) => void handleDrop(e, idx)}
              onDragEnd={handleDragEnd}
              onClick={() => handleEditStep(item, idx)}
              className={`relative flex select-none items-center gap-3.5 rounded-2xl border bg-white p-3.5 transition-all ${
                canDrag
                  ? "cursor-grab active:cursor-grabbing"
                  : "cursor-pointer"
              } ${
                isSelected
                  ? "border-zinc-900 ring-2 ring-zinc-900/10"
                  : "border-zinc-200 hover:border-zinc-300"
              } ${
                isDragging
                  ? "scale-[0.99] border-zinc-400 bg-zinc-50 opacity-50"
                  : ""
              } ${
                isDropTarget
                  ? "border-dashed border-zinc-900 bg-zinc-50/70"
                  : ""
              }`}
            >
              {dropPosition === "above" && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 -top-1.5 h-0.5 rounded-full bg-zinc-900"
                />
              )}
              {dropPosition === "below" && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 -bottom-1.5 h-0.5 rounded-full bg-zinc-900"
                />
              )}

              {displayedSteps.length > 1 && (
                <div
                  className="shrink-0 p-1 text-zinc-400 transition-colors hover:text-zinc-700"
                  title="Tahan dan seret untuk mengubah urutan"
                  aria-hidden="true"
                >
                  <GripVertical className="h-4 w-4" />
                </div>
              )}

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-sm font-bold text-zinc-900">
                {String(item.step).padStart(2, "0")}
              </div>

              {item.mediaUrl && (
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
                  <Image
                    src={resolvePublicAssetUrl(item.mediaUrl) || item.mediaUrl}
                    alt=""
                    fill
                    draggable={false}
                    className="object-cover"
                    unoptimized
                  />
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate text-sm font-semibold text-zinc-900">
                    {item.title}
                  </h3>
                  {isUsingDefaults && (
                    <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600">
                      Bawaan
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="mt-0.5 line-clamp-2 text-xs text-zinc-500">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 flex-col gap-1">
                <button
                  type="button"
                  disabled={idx === 0 || submitting || reordering}
                  onClick={(e) => {
                    e.stopPropagation();
                    void moveStep(idx, "up");
                  }}
                  className="rounded-lg border border-zinc-200 p-1 text-zinc-600 hover:bg-zinc-50 disabled:opacity-25"
                  title="Naikkan langkah"
                  aria-label={`Naikkan langkah ${item.title}`}
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={
                    idx === displayedSteps.length - 1 ||
                    submitting ||
                    reordering
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    void moveStep(idx, "down");
                  }}
                  className="rounded-lg border border-zinc-200 p-1 text-zinc-600 hover:bg-zinc-50 disabled:opacity-25"
                  title="Turunkan langkah"
                  aria-label={`Turunkan langkah ${item.title}`}
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  disabled={submitting || reordering}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEditStep(item, idx);
                  }}
                  className={adminButtonClass("secondary", "icon-sm")}
                  title="Edit langkah"
                  aria-label={`Edit langkah ${item.title}`}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={submitting || reordering}
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteTarget({
                      id: isUsingDefaults ? null : item.id,
                      defaultIndex: isUsingDefaults ? idx : null,
                      title: item.title,
                    });
                  }}
                  className={adminButtonClass("danger", "icon-sm")}
                  title="Hapus langkah"
                  aria-label={`Hapus langkah ${item.title}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Form Langkah */}
      <AdminFormModal
        open={isModalOpen}
        onClose={() => closeModal()}
        busy={submitting}
        title={isEditing ? "Edit Langkah" : "Langkah Baru"}
        description="Atur nomor langkah, judul, penjelasan, dan gambar ilustrasi."
        size="lg"
      >
        <form onSubmit={handleStepSubmit} className="space-y-4">
          <div className="grid grid-cols-4 gap-3">
            <div>
              <label htmlFor="step" className={adminLabelClass}>
                Nomor Langkah
              </label>
              <input
                id="step"
                type="number"
                min={1}
                value={stepForm.step}
                onChange={(e) =>
                  setStepForm({ ...stepForm, step: Number(e.target.value) })
                }
                className={adminInputClass}
                required
              />
              {formErrors.step && (
                <p className={adminErrorClass}>{formErrors.step[0]}</p>
              )}
            </div>

            <div className="col-span-3">
              <label htmlFor="title" className={adminLabelClass}>
                Judul *
              </label>
              <input
                id="title"
                type="text"
                value={stepForm.title}
                onChange={(e) =>
                  setStepForm({ ...stepForm, title: e.target.value })
                }
                className={adminInputClass}
                required
                placeholder="Contoh: Sentuh Benteng & Ambil FRESH"
              />
              {formErrors.title && (
                <p className={adminErrorClass}>{formErrors.title[0]}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="description" className={adminLabelClass}>
              Penjelasan Singkat
            </label>
            <textarea
              id="description"
              value={stepForm.description}
              onChange={(e) =>
                setStepForm({ ...stepForm, description: e.target.value })
              }
              className={adminTextareaClass}
              rows={3}
              placeholder="Contoh: Sentuh markas timmu untuk mengaktifkan status FRESH agar bisa menangkap lawan."
            />
          </div>

          <div>
            <span className={adminLabelClass}>Gambar Langkah (Opsional)</span>
            {stepForm.mediaUrl.trim() ? (
              <div className="relative mb-2.5 aspect-video w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
                <Image
                  src={
                    resolvePublicAssetUrl(stepForm.mediaUrl) ||
                    stepForm.mediaUrl
                  }
                  alt="Pratinjau langkah"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            ) : null}
            <AssetUploader
              purpose="how-to-play-media"
              onUploaded={handleStepMediaUploaded}
              disabled={submitting}
            />
          </div>

          <div className="flex justify-end gap-2 border-t border-zinc-100 pt-4">
            <button
              type="button"
              onClick={() => closeModal()}
              disabled={submitting}
              className={adminButtonClass("secondary", "md")}
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className={adminButtonClass("primary", "md")}
            >
              {submitting
                ? "Menyimpan..."
                : isEditing
                  ? "Simpan Perubahan"
                  : "Tambah Langkah"}
            </button>
          </div>
        </form>
      </AdminFormModal>

      <DeleteConfirmDialog
        open={!!deleteTarget}
        title="Hapus Langkah"
        message={`Yakin hapus "${deleteTarget?.title}"?`}
        onConfirm={handleDeleteStep}
        onCancel={() => setDeleteTarget(null)}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
