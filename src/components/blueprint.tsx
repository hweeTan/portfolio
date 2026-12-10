"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type Mode = "off" | "held" | "pinned";
type Box = { id: number; name: string; note?: string; x: number; y: number; w: number; h: number };

export const BLUEPRINT_TOGGLE_EVENT = "workbench:blueprint-toggle";

function isTyping(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

function measure(): Box[] {
  const vh = window.innerHeight;
  const boxes: Box[] = [];
  document.querySelectorAll<HTMLElement>("[data-bp]").forEach((el, id) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.bottom < 0 || r.top > vh) return;
    boxes.push({
      id,
      name: el.dataset.bp ?? "",
      note: el.dataset.bpNote,
      x: r.left,
      y: r.top,
      w: r.width,
      h: r.height,
    });
  });
  return boxes;
}

export function Blueprint() {
  const [mode, setMode] = useState<Mode>("off");
  const [boxes, setBoxes] = useState<Box[]>([]);
  const active = mode !== "off";

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setMode("off");
      if (e.key.toLowerCase() !== "b" || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (isTyping(e.target)) return;
      setMode((m) => (m === "pinned" ? m : "held"));
    };
    const onUp = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "b") setMode((m) => (m === "held" ? "off" : m));
    };
    const onBlur = () => setMode((m) => (m === "held" ? "off" : m));
    const onToggle = () => setMode((m) => (m === "off" ? "pinned" : "off"));

    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    window.addEventListener(BLUEPRINT_TOGGLE_EVENT, onToggle);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener(BLUEPRINT_TOGGLE_EVENT, onToggle);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    root.dataset.blueprint = "";
    let frame = 0;
    let last = "";
    const tick = () => {
      const next = measure();
      const key = JSON.stringify(next);
      if (key !== last) {
        last = key;
        setBoxes(next);
      }
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(frame);
      delete root.dataset.blueprint;
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      <div
        aria-hidden
        data-print-hide
        className="pointer-events-none fixed inset-0 z-[60] font-mono text-[10px] leading-none text-blueprint"
      >
        {boxes.map((b) => (
          <div
            key={b.id}
            className="absolute border border-dashed border-blueprint/70"
            style={{ left: b.x, top: b.y, width: b.w, height: b.h }}
          >
            <span
              className={cn(
                "absolute left-[-1px] flex items-center gap-1.5 bg-blueprint px-1.5 py-[3px] whitespace-nowrap text-background",
                b.y < 18 ? "top-0" : "-top-[17px]",
              )}
            >
              {b.name}
              <span className="opacity-70">
                {Math.round(b.w)}×{Math.round(b.h)}
              </span>
            </span>
            {b.note && (
              <span className="absolute right-0 bottom-0 max-w-[min(280px,100%)] translate-y-full border-l border-blueprint/50 bg-background/90 px-1.5 py-1 text-[10px] leading-snug italic">
                {b.note}
              </span>
            )}
          </div>
        ))}
      </div>

      <div
        role="status"
        data-print-hide
        className="fixed bottom-4 left-4 z-[61] flex items-center gap-3 rounded-md border border-blueprint/40 bg-background/95 px-3 py-2 font-mono text-[11px] shadow-sm backdrop-blur"
      >
        <span className="size-2 rounded-full bg-blueprint" />
        <span className="text-foreground">
          Blueprint · 8 pt grid, 64 pt modules · {mode === "held" ? "release B to close" : "Esc to close"}
        </span>
        {mode === "pinned" && (
          <button
            type="button"
            onClick={() => setMode("off")}
            className="rounded p-0.5 text-muted-foreground hover:text-foreground"
            aria-label="Close blueprint"
          >
            <X className="size-3.5" />
          </button>
        )}
      </div>
    </>
  );
}
