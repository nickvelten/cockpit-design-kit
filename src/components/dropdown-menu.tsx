"use client";

// components/dropdown-menu.tsx — klein menu onder een trigger
// Sluit op klik buiten, Escape en bij keuze. Geen positionering-library:
// het menu hangt rechts (of links) onder de trigger.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type DropdownItem = {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  href?: string;
  onSelect?: () => void;
  tone?: "default" | "danger";
  separatorBefore?: boolean;
  /** Keuzemenu: geeft aan of deze optie nu gekozen is. */
  checked?: boolean;
};

export function DropdownMenu({
  trigger,
  items,
  align = "end",
  className,
  label,
}: {
  /** Inhoud van de triggerknop. */
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: "start" | "end";
  /** Classes voor de triggerknop. */
  className?: string;
  /** aria-label voor de trigger. */
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        className={className}
      >
        {trigger}
      </button>
      {open && (
        <div
          role="menu"
          className={cn(
            "absolute z-50 mt-2 w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg animate-in fade-in zoom-in-95 duration-100",
            align === "end" ? "right-0" : "left-0",
          )}
        >
          {items.map((item, i) => {
            const Icon = item.icon;
            const cls = cn(
              "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
              item.tone === "danger" ? "text-red-700 hover:bg-red-50" : "text-foreground hover:bg-muted",
            );
            const inner = (
              <>
                {Icon && <Icon className="size-4 shrink-0 opacity-70" />}
                <span className="flex-1 truncate">{item.label}</span>
                {item.checked && <Check className="size-4 shrink-0 text-brand" />}
              </>
            );
            return (
              <div key={item.label}>
                {item.separatorBefore && i > 0 && <div className="my-1 h-px bg-border" />}
                {item.href ? (
                  <Link href={item.href} role="menuitem" className={cls} onClick={() => setOpen(false)}>
                    {inner}
                  </Link>
                ) : (
                  <button
                    type="button"
                    {...(item.checked === undefined ? { role: "menuitem" } : { role: "menuitemradio", "aria-checked": item.checked })}
                    className={cls}
                    onClick={() => {
                      setOpen(false);
                      item.onSelect?.();
                    }}
                  >
                    {inner}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
