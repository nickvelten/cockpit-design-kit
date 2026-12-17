"use client";

// components/toast.tsx — meldingen rechtsonder
// Gebruik: `toast("Opgeslagen")` of `toast("Mislukt", { tone: "error" })`.
// Mount één keer `<Toaster />` in de shell. Geen externe library; `sonner`
// doet hetzelfde als je meer nodig hebt.

import { useSyncExternalStore } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "success" | "error" | "info";
type Toast = { id: number; message: string; tone: Tone };

let toasts: Toast[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const getSnapshot = () => toasts;
const EMPTY: Toast[] = [];
const getServerSnapshot = () => EMPTY;

export function toast(message: string, opts: { tone?: Tone; duration?: number } = {}) {
  const t: Toast = { id: nextId++, message, tone: opts.tone ?? "success" };
  toasts = [...toasts, t];
  emit();
  setTimeout(() => dismiss(t.id), opts.duration ?? 3500);
  return t.id;
}

export function dismiss(id: number) {
  if (!toasts.some((t) => t.id === id)) return;
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

const ICON: Record<Tone, React.ComponentType<{ className?: string }>> = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};
const ICON_CLASS: Record<Tone, string> = {
  success: "text-emerald-600",
  error: "text-red-600",
  info: "text-brand",
};

export function Toaster() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (items.length === 0) return null;
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[70] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-2">
      {items.map((t) => {
        const Icon = ICON[t.tone];
        return (
          <div
            key={t.id}
            role="status"
            className="pointer-events-auto flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm text-card-foreground shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200"
          >
            <Icon className={cn("mt-0.5 size-4 shrink-0", ICON_CLASS[t.tone])} />
            <span className="flex-1">{t.message}</span>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              aria-label="Sluiten"
              className="-mr-1 -mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
