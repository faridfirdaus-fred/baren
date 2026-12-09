"use client";

import { useEffect, useId, type ReactNode } from "react";
import { X } from "lucide-react";
import { adminButtonClass } from "./button-styles";

export type AdminFormModalSize = "md" | "lg" | "xl" | "2xl";

const sizeClassMap: Record<AdminFormModalSize, string> = {
  md: "max-w-lg",
  lg: "max-w-xl",
  xl: "max-w-2xl",
  "2xl": "max-w-3xl",
};

interface AdminFormModalProps {
  open: boolean;
  title: string;
  description?: string;
  size?: AdminFormModalSize;
  busy?: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function AdminFormModal({
  open,
  title,
  description,
  size = "lg",
  busy = false,
  onClose,
  children,
}: AdminFormModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !busy) {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, busy, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 backdrop-blur-xs"
      onClick={() => {
        if (!busy) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className={`flex max-h-[90vh] w-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl ${sizeClassMap[size]}`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-zinc-100 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="text-base font-bold tracking-tight text-zinc-900 sm:text-lg"
            >
              {title}
            </h2>
            {description && (
              <p className="mt-0.5 text-xs text-zinc-500">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            className={adminButtonClass("ghost", "icon-sm", "shrink-0")}
            aria-label="Tutup dialog"
            title="Tutup"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-6">{children}</div>
      </div>
    </div>
  );
}
