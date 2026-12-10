"use client";

import { BLUEPRINT_TOGGLE_EVENT } from "@/components/blueprint";

export function BlueprintButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(BLUEPRINT_TOGGLE_EVENT))}
      className="underline decoration-dotted underline-offset-4 hover:text-foreground"
    >
      Hold <kbd className="rounded border border-border bg-muted px-1 font-mono text-[10px]">B</kbd> to see
      how this page is built
    </button>
  );
}
