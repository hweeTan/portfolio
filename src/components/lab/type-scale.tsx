"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

const ratios = [
  { name: "Major second", value: 1.125 },
  { name: "Minor third", value: 1.2 },
  { name: "Major third", value: 1.25 },
  { name: "Perfect fourth", value: 1.333 },
  { name: "Golden ratio", value: 1.618 },
];

const steps = [
  { token: "display", n: 5, sample: "The workbench" },
  { token: "h1", n: 4, sample: "Shared building blocks" },
  { token: "h2", n: 3, sample: "Components are products" },
  { token: "h3", n: 2, sample: "Hard to misuse, easy to adopt" },
  { token: "lead", n: 1, sample: "One decision that produces many consistent ones." },
  { token: "body", n: 0, sample: "Every step is the base size multiplied by the ratio, once per step." },
  { token: "small", n: -1, sample: "Captions, metadata and helper text." },
];

const round = (n: number) => Math.round(n * 4) / 4;
const first = (v: number | readonly number[]) => (Array.isArray(v) ? v[0] : (v as number));

export function TypeScale() {
  const [base, setBase] = useState(16);
  const [ratio, setRatio] = useState(ratios[2]);
  const [serif, setSerif] = useState(true);
  const [copied, setCopied] = useState(false);

  const scale = steps.map((s) => ({ ...s, px: round(base * ratio.value ** s.n) }));
  const css = `:root {\n${scale.map((s) => `  --text-${s.token}: ${+(s.px / 16).toFixed(4)}rem; /* ${s.px}px */`).join("\n")}\n}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div data-bp="TypeScale" className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between font-mono text-[11px] tracking-wide uppercase">
            <span className="text-muted-foreground">Base size</span>
            <span className="tabular-nums">{base}px</span>
          </div>
          <Slider
            min={12}
            max={22}
            step={1}
            value={[base]}
            onValueChange={(v) => setBase(first(v))}
            aria-label="Base size"
          />
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2.5 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
            Ratio
          </legend>
          {ratios.map((r) => (
            <button
              key={r.name}
              type="button"
              aria-pressed={r.name === ratio.name}
              onClick={() => setRatio(r)}
              className={cn(
                "flex items-center justify-between rounded-md border px-3 py-2 text-left text-sm transition-colors",
                r.name === ratio.name
                  ? "border-primary/50 bg-accent text-accent-foreground"
                  : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {r.name}
              <span className="font-mono text-xs tabular-nums">{r.value}</span>
            </button>
          ))}
        </fieldset>

        <div
          className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1"
          role="radiogroup"
          aria-label="Heading typeface"
        >
          {[true, false].map((v) => (
            <button
              key={String(v)}
              type="button"
              role="radio"
              aria-checked={serif === v}
              onClick={() => setSerif(v)}
              className={cn(
                "rounded-md py-1.5 text-xs transition-colors",
                serif === v
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {v ? "Serif headings" : "Sans headings"}
            </button>
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-6">
        <ol className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
          {scale.map((s) => (
            <li
              key={s.token}
              className="grid grid-cols-[72px_1fr] items-baseline gap-4 overflow-hidden px-4 py-3"
            >
              <span className="font-mono text-[11px] text-muted-foreground">
                {s.token}
                <br />
                <span className="tabular-nums">{s.px}px</span>
              </span>
              <span
                className={cn("truncate leading-tight", s.n >= 2 && serif ? "font-serif tracking-tight" : "")}
                style={{ fontSize: s.px }}
              >
                {s.sample}
              </span>
            </li>
          ))}
        </ol>

        <div className="relative">
          <pre className="overflow-x-auto rounded-xl border border-border bg-muted/50 p-4 font-mono text-xs leading-relaxed">
            {css}
          </pre>
          <Button variant="outline" size="sm" className="absolute top-3 right-3" onClick={copy}>
            {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy tokens"}
          </Button>
        </div>
      </div>
    </div>
  );
}
