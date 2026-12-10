"use client";

import { useMemo, useSyncExternalStore } from "react";

const KEY = "workbench:explored";
const EVENT = "workbench:explored-change";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

export function markExplored(slug: string) {
  try {
    const current = new Set<string>(JSON.parse(read()));
    if (current.has(slug)) return;
    current.add(slug);
    localStorage.setItem(KEY, JSON.stringify([...current]));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // Private browsing can block storage; the map just stays empty.
  }
}

export function resetExplored() {
  try {
    localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(EVENT));
  } catch {}
}

/** Returns null until hydrated so server and first client render agree. */
export function useExplored(): Set<string> | null {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  return useMemo(() => {
    if (raw === null) return null;
    try {
      return new Set<string>(JSON.parse(raw));
    } catch {
      return new Set<string>();
    }
  }, [raw]);
}
