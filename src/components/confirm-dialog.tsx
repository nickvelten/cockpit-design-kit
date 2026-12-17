"use client";

// components/confirm-dialog.tsx — bevestigen met één await
// Vervangt window.confirm(). Gebouwd op het native <dialog>: de browser regelt
// de focus-trap, Escape en het terugzetten van de focus.
//
//   const { confirm, confirmDialog } = useConfirm();
//   if (!(await confirm({ title: "Order annuleren?", danger: true }))) return;
//   …
//   return <>{…}{confirmDialog}</>;

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type ConfirmOptions = {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Onomkeerbaar: rode knop, en de focus begint op annuleren. */
  danger?: boolean;
};

export function useConfirm() {
  const ref = useRef<HTMLDialogElement>(null);
  const resolve = useRef<((ok: boolean) => void) | null>(null);
  const [options, setOptions] = useState<ConfirmOptions>({ title: "" });

  function settle(ok: boolean) {
    resolve.current?.(ok);
    resolve.current = null;
    ref.current?.close();
  }

  function confirm(next: ConfirmOptions): Promise<boolean> {
    resolve.current?.(false);
    setOptions(next);
    if (!ref.current?.open) ref.current?.showModal();
    return new Promise((r) => {
      resolve.current = r;
    });
  }

  const { title, description, danger, confirmLabel = danger ? "Verwijderen" : "Bevestigen", cancelLabel = "Annuleren" } = options;

  const confirmDialog = (
    <dialog
      ref={ref}
      role="alertdialog"
      aria-labelledby="confirm-title"
      aria-describedby={description ? "confirm-text" : undefined}
      onClose={() => settle(false)}
      onClick={(e) => e.target === e.currentTarget && settle(false)}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-border bg-card text-card-foreground shadow-2xl backdrop:bg-black/40 backdrop:backdrop-blur-sm"
    >
      <div className="p-5">
        <h2 id="confirm-title" className="text-base font-semibold tracking-tight">
          {title}
        </h2>
        {description && (
          <p id="confirm-text" className="mt-1 text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      <div className="flex justify-end gap-2 border-t border-border px-5 py-3">
        {/* Eerste knop krijgt bij openen de focus: de veilige keuze. */}
        <button type="button" onClick={() => settle(false)} className="h-9 rounded-lg px-4 text-sm font-medium text-muted-foreground hover:bg-muted">
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={() => settle(true)}
          className={cn("h-9 rounded-lg px-4 text-sm font-medium text-white hover:opacity-90", danger ? "bg-red-600" : "bg-brand")}
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  );

  return { confirm, confirmDialog };
}
