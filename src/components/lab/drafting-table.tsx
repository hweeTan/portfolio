"use client";

import { useRef, useState } from "react";
import { Eraser, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const GRID = 8;
type Rect = { x: number; y: number; w: number; h: number };

const snap = (n: number) => Math.round(n / GRID) * GRID;

function normalise(a: { x: number; y: number }, b: { x: number; y: number }): Rect {
  const x = Math.min(a.x, b.x);
  const y = Math.min(a.y, b.y);
  return { x, y, w: Math.abs(b.x - a.x), h: Math.abs(b.y - a.y) };
}

export function DraftingTable() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [rects, setRects] = useState<Rect[]>([
    { x: 32, y: 32, w: 288, h: 48 },
    { x: 32, y: 112, w: 160, h: 160 },
    { x: 224, y: 112, w: 96, h: 160 },
  ]);
  const [start, setStart] = useState<{ x: number; y: number } | null>(null);
  const [current, setCurrent] = useState<{ x: number; y: number } | null>(null);

  const point = (e: React.PointerEvent) => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: snap(e.clientX - r.left), y: snap(e.clientY - r.top) };
  };

  const draft = start && current ? normalise(start, current) : null;
  const all = draft && draft.w > 0 && draft.h > 0 ? [...rects, draft] : rects;
  const css = rects.length
    ? rects
        .map((r, i) => `.box-${i + 1} { left: ${r.x}px; top: ${r.y}px; width: ${r.w}px; height: ${r.h}px; }`)
        .join("\n")
    : "/* Drag on the table to draw a box. */";

  return (
    <div data-bp="DraftingTable" className="flex flex-col gap-4">
      <div className="relative overflow-hidden rounded-xl border border-blueprint/40 bg-[color-mix(in_oklch,var(--blueprint)_7%,var(--card))]">
        <svg
          ref={svgRef}
          className="block h-[420px] w-full cursor-crosshair touch-none select-none"
          role="img"
          aria-label={`Drafting table with ${rects.length} boxes`}
          onPointerDown={(e) => {
            (e.target as Element).setPointerCapture?.(e.pointerId);
            const p = point(e);
            setStart(p);
            setCurrent(p);
          }}
          onPointerMove={(e) => start && setCurrent(point(e))}
          onPointerUp={() => {
            if (draft && draft.w >= GRID && draft.h >= GRID) setRects((r) => [...r, draft]);
            setStart(null);
            setCurrent(null);
          }}
        >
          <defs>
            <pattern id="dt-minor" width={GRID} height={GRID} patternUnits="userSpaceOnUse">
              <path
                d={`M ${GRID} 0 L 0 0 0 ${GRID}`}
                fill="none"
                stroke="var(--blueprint)"
                strokeOpacity="0.15"
              />
            </pattern>
            <pattern id="dt-major" width={GRID * 8} height={GRID * 8} patternUnits="userSpaceOnUse">
              <rect width={GRID * 8} height={GRID * 8} fill="url(#dt-minor)" />
              <path
                d={`M ${GRID * 8} 0 L 0 0 0 ${GRID * 8}`}
                fill="none"
                stroke="var(--blueprint)"
                strokeOpacity="0.35"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dt-major)" />

          {all.map((r, i) => {
            const isDraft = draft && i === all.length - 1 && all.length > rects.length;
            return (
              <g key={i} className="font-mono" fontSize="10">
                <rect
                  x={r.x + 0.5}
                  y={r.y + 0.5}
                  width={r.w}
                  height={r.h}
                  fill="var(--blueprint)"
                  fillOpacity={isDraft ? 0.08 : 0.12}
                  stroke="var(--blueprint)"
                  strokeDasharray={isDraft ? "4 3" : undefined}
                />
                <line
                  x1={r.x}
                  x2={r.x + r.w}
                  y1={r.y - 6}
                  y2={r.y - 6}
                  stroke="var(--blueprint)"
                  strokeOpacity="0.6"
                />
                <text x={r.x + r.w / 2} y={r.y - 9} textAnchor="middle" fill="var(--blueprint)">
                  {r.w}
                </text>
                <text x={r.x + r.w + 9} y={r.y + r.h / 2} fill="var(--blueprint)" dominantBaseline="middle">
                  {r.h}
                </text>
                {!isDraft && r.w >= 40 && r.h >= 24 && (
                  <text x={r.x + 6} y={r.y + 14} fill="var(--blueprint)" fillOpacity="0.8">
                    .box-{i + 1}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <p className="pointer-events-none absolute right-3 bottom-3 font-mono text-[11px] text-blueprint">
          drag to draw · snaps to {GRID} pt
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setRects((r) => r.slice(0, -1))}
          disabled={!rects.length}
        >
          <Undo2 /> Undo
        </Button>
        <Button variant="outline" size="sm" onClick={() => setRects([])} disabled={!rects.length}>
          <Eraser /> Clear table
        </Button>
      </div>

      <pre className="overflow-x-auto rounded-xl border border-border bg-muted/50 p-4 font-mono text-xs leading-relaxed">
        {css}
      </pre>
    </div>
  );
}
