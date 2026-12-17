"use client";

// lib/stored.ts — kleine reactieve laag op localStorage
// Voor voorkeuren per browser (ingeklapte secties, opgeslagen weergaven).
// Werkt zonder opslag door met null, en houdt andere tabbladen gelijk.

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function useStored(key: string): [string | null, (value: string) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );
  const set = useCallback(
    (next: string) => {
      try {
        localStorage.setItem(key, next);
      } catch {}
      listeners.forEach((l) => l());
    },
    [key],
  );
  return [value, set];
}

/** JSON lezen zonder te struikelen over kapotte opslag. */
export function parseStored<T>(raw: string | null, isValid: (v: unknown) => v is T, fallback: T): T {
  try {
    const v: unknown = JSON.parse(raw ?? "null");
    return isValid(v) ? v : fallback;
  } catch {
    return fallback;
  }
}
