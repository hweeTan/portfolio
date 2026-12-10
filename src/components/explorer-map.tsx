"use client";

import Link from "next/link";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { markExplored, useExplored } from "@/lib/explored";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

type MapNote = { slug: string; title: string };

export function ExplorerMap({ notes }: { notes: MapNote[] }) {
  const explored = useExplored();
  const count = explored ? notes.filter((n) => explored.has(n.slug)).length : 0;
  const complete = explored !== null && count === notes.length;

  return (
    <div data-bp="ExplorerMap" className="flex flex-col gap-2.5">
      <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
        Explorer&rsquo;s map · {count}/{notes.length} notes read
      </p>
      <ol className="flex flex-wrap gap-1.5" aria-label="Notes you have read">
        {notes.map((note) => {
          const read = explored?.has(note.slug) ?? false;
          return (
            <li key={note.slug}>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Link
                      href={`/notes/${note.slug}`}
                      aria-label={`${note.title}${read ? " (read)" : ""}`}
                      className={cn(
                        "block size-4 rounded-[3px] border transition-colors",
                        read
                          ? "border-primary bg-primary"
                          : "border-dashed border-muted-foreground/40 hover:border-primary",
                      )}
                    />
                  }
                />
                <TooltipContent>{read ? note.title : "Unexplored note"}</TooltipContent>
              </Tooltip>
            </li>
          );
        })}
      </ol>
      <p className="text-xs text-muted-foreground">
        {complete ? (
          <>
            Every note read. A drawer has opened:{" "}
            <Link href="/lab/drafting-table" className="text-primary underline-offset-4 hover:underline">
              the drafting table
            </Link>
            .
          </>
        ) : (
          "Read every note in the notebook and something on the bench unlocks."
        )}
      </p>
    </div>
  );
}

export function MarkExplored({ slug }: { slug: string }) {
  useEffect(() => markExplored(slug), [slug]);
  return null;
}
