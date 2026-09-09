// components/error-state.tsx — "dit ging mis"
// Zelfde vorm als EmptyState, maar in destructive-tint en met een
// opnieuw-proberen-actie. Nooit een massief rood vlak.

import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export function ErrorState({
  title = "Er ging iets mis",
  description,
  action,
  className,
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 px-6 py-10 text-center dark:border-red-500/30",
        className,
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-xl bg-white/70 dark:bg-white/10">
        <AlertTriangle className="size-5 text-red-700" />
      </div>
      <div className="mt-4 text-sm font-semibold text-red-800">{title}</div>
      {description && <p className="mt-1 max-w-sm text-sm text-red-700/80">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
