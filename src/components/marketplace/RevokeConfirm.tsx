"use client";

import { useEffect } from "react";

export function RevokeConfirm({
  open,
  title,
  description,
  confirmLabel = "Revoke access",
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-ink/30"
        onClick={onCancel}
      />
      <div className="relative w-full max-w-[460px] border border-line bg-paper p-6">
        <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-rose">
          Revoke
        </div>
        <h2 className="mt-2 text-[20px] font-medium tracking-tight text-ink">
          {title}
        </h2>
        <p className="mt-3 text-[14px] leading-[1.6] text-ink-2">
          {description}
        </p>
        <div className="mt-6 flex items-center justify-end gap-2">
          <button
            onClick={onCancel}
            className="border border-line bg-paper px-3 py-1.5 text-[13px] text-ink hover:bg-veil"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="border border-rose bg-rose px-3 py-1.5 text-[13px] text-white hover:opacity-90"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
