"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { resetExplored, useExplored } from "@/lib/explored";
import { DraftingTable } from "@/components/lab/drafting-table";

export function DraftingGate({ notes }: { notes: { slug: string; title: string }[] }) {
  const explored = useExplored();

  if (explored === null) {
    return <div className="h-[420px] animate-pulse rounded-xl border border-border bg-muted/40" />;
  }

  const unread = notes.filter((n) => !explored.has(n.slug));

  if (unread.length > 0) {
    return (
      <div className="flex flex-col items-start gap-5 rounded-xl border border-dashed border-border p-6 sm:p-8">
        <span className="flex items-center gap-2 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
          <Lock className="size-3.5" /> This drawer is locked
        </span>
        <p className="max-w-prose font-serif text-2xl leading-snug tracking-tight">
          {notes.length - unread.length} of {notes.length} notes read. The drafting table opens once
          you&rsquo;ve read them all.
        </p>
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">Still to read:</p>
          <ul className="flex flex-col gap-1.5">
            {unread.map((n) => (
              <li key={n.slug}>
                <Link href={`/notes/${n.slug}`} className="text-primary underline-offset-4 hover:underline">
                  {n.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <DraftingTable />
      <button
        type="button"
        onClick={resetExplored}
        className="self-start text-xs text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground"
      >
        Lock the drawer again
      </button>
    </div>
  );
}
