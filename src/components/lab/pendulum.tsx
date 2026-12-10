"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

const bodies = [
  { name: "Earth", g: 9.81 },
  { name: "Moon", g: 1.62 },
  { name: "Mars", g: 3.71 },
  { name: "Jupiter", g: 24.79 },
];

const MAX_LENGTH = 3;
const first = (v: number | readonly number[]) => (Array.isArray(v) ? v[0] : (v as number));

function Control({ label, value, children }: { label: string; value: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-baseline justify-between font-mono text-[11px] tracking-wide uppercase">
        <span className="text-muted-foreground">{label}</span>
        <span className="text-foreground tabular-nums">{value}</span>
      </div>
      {children}
    </div>
  );
}

export function Pendulum() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [length, setLength] = useState(1.5);
  const [body, setBody] = useState(bodies[0]);
  const [damping, setDamping] = useState(0.02);
  const [running, setRunning] = useState(true);
  const [trace, setTrace] = useState(true);
  const [readout, setReadout] = useState({ angle: 0, measured: 0 });

  const sim = useRef({
    theta: 0.6,
    omega: 0,
    dragging: false,
    lastCross: -1,
    time: 0,
    measured: 0,
    trail: [] as [number, number][],
  });
  const params = useRef({ length, g: body.g, damping, running, trace });
  useEffect(() => {
    params.current = { length, g: body.g, damping, running, trace };
  }, [length, body, damping, running, trace]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let last = performance.now();
    let colors = { fg: "#222", primary: "#2a5bd7", muted: "#999", grid: "rgba(0,0,0,.06)" };
    let tick = 0;

    const readColors = () => {
      const s = getComputedStyle(canvas);
      const v = (n: string) => s.getPropertyValue(n).trim();
      colors = {
        fg: v("--foreground") || colors.fg,
        primary: v("--primary") || colors.primary,
        muted: v("--muted-foreground") || colors.muted,
        grid: v("--border") || colors.grid,
      };
    };

    const geometry = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
      }
      const scale = (rect.height - 56) / MAX_LENGTH;
      return { w: rect.width, h: rect.height, dpr, px: rect.width / 2, py: 24, scale };
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const p = params.current;
      const s = sim.current;
      const { w, h, dpr, px, py, scale } = geometry();
      if (tick++ % 30 === 0) readColors();

      if (p.running && !s.dragging) {
        const steps = 8;
        const h2 = dt / steps;
        for (let i = 0; i < steps; i++) {
          const alpha = -(p.g / p.length) * Math.sin(s.theta) - p.damping * s.omega;
          s.omega += alpha * h2;
          const prev = s.theta;
          s.theta += s.omega * h2;
          s.time += h2;
          if (prev < 0 && s.theta >= 0) {
            if (s.lastCross >= 0) s.measured = s.time - s.lastCross;
            s.lastCross = s.time;
          }
        }
      }

      const r = p.length * scale;
      const bx = px + r * Math.sin(s.theta);
      const by = py + r * Math.cos(s.theta);
      if (p.trace && p.running && !s.dragging) {
        s.trail.push([bx, by]);
        if (s.trail.length > 240) s.trail.shift();
      } else if (!p.trace) {
        s.trail = [];
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = colors.grid;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, h - 8);
      ctx.stroke();
      ctx.setLineDash([]);

      for (let m = 0.5; m <= MAX_LENGTH; m += 0.5) {
        const y = py + m * scale;
        ctx.fillStyle = colors.muted;
        ctx.font = "10px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.fillText(`${m.toFixed(1)} m`, 8, y + 3);
        ctx.fillRect(px - 3, y, 6, 1);
      }

      s.trail.forEach(([x, y], i) => {
        ctx.globalAlpha = (i / s.trail.length) * 0.35;
        ctx.fillStyle = colors.primary;
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      ctx.strokeStyle = colors.fg;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(bx, by);
      ctx.stroke();

      ctx.fillStyle = colors.fg;
      ctx.fillRect(px - 18, py - 3, 36, 3);

      ctx.fillStyle = colors.primary;
      ctx.beginPath();
      ctx.arc(bx, by, 11, 0, Math.PI * 2);
      ctx.fill();

      if (tick % 6 === 0) setReadout({ angle: (s.theta * 180) / Math.PI, measured: s.measured });
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const angleFrom = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const dx = e.clientX - rect.left - rect.width / 2;
      const dy = e.clientY - rect.top - 24;
      return Math.max(-Math.PI * 0.95, Math.min(Math.PI * 0.95, Math.atan2(dx, dy)));
    };
    const onDown = (e: PointerEvent) => {
      const s = sim.current;
      s.dragging = true;
      s.theta = angleFrom(e);
      s.omega = 0;
      s.trail = [];
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (sim.current.dragging) sim.current.theta = angleFrom(e);
    };
    const onUp = () => {
      const s = sim.current;
      s.dragging = false;
      s.lastCross = -1;
      s.measured = 0;
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const theory = 2 * Math.PI * Math.sqrt(length / body.g);

  const restart = () => {
    Object.assign(sim.current, { theta: 0.6, omega: 0, lastCross: -1, measured: 0, trail: [] });
    setRunning(true);
  };

  return (
    <div data-bp="Pendulum" className="grid gap-6 lg:grid-cols-[1fr_260px]">
      <div className="relative overflow-hidden rounded-xl border border-border bg-card">
        <canvas
          ref={canvasRef}
          className="block h-[380px] w-full cursor-grab touch-none active:cursor-grabbing sm:h-[440px]"
          aria-label={`Pendulum simulation, currently at ${readout.angle.toFixed(0)} degrees. Drag the bob to set a new angle.`}
          role="img"
        />
        <p className="pointer-events-none absolute right-3 bottom-3 font-mono text-[11px] text-muted-foreground">
          drag the bob
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-3 font-mono">
          <div className="rounded-lg border border-border p-3">
            <p className="text-[10px] tracking-wide text-muted-foreground uppercase">Measured T</p>
            <p className="mt-1 text-xl tabular-nums">
              {readout.measured ? `${readout.measured.toFixed(2)}s` : "—"}
            </p>
          </div>
          <div className="rounded-lg border border-border p-3">
            <p className="text-[10px] tracking-wide text-muted-foreground uppercase">2π√(L/g)</p>
            <p className="mt-1 text-xl tabular-nums">{theory.toFixed(2)}s</p>
          </div>
        </div>

        <Control label="Length" value={`${length.toFixed(2)} m`}>
          <Slider
            min={0.3}
            max={MAX_LENGTH}
            step={0.05}
            value={[length]}
            onValueChange={(v) => setLength(first(v))}
            aria-label="Length"
          />
        </Control>
        <Control label="Damping" value={damping.toFixed(2)}>
          <Slider
            min={0}
            max={0.5}
            step={0.01}
            value={[damping]}
            onValueChange={(v) => setDamping(first(v))}
            aria-label="Damping"
          />
        </Control>

        <div className="flex flex-col gap-2.5">
          <span className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
            Gravity · {body.g} m/s²
          </span>
          <div
            className="grid grid-cols-4 gap-1 rounded-lg bg-muted p-1"
            role="radiogroup"
            aria-label="Gravity"
          >
            {bodies.map((b) => (
              <button
                key={b.name}
                type="button"
                role="radio"
                aria-checked={b.name === body.name}
                onClick={() => setBody(b)}
                className={cn(
                  "rounded-md py-1.5 text-xs transition-colors",
                  b.name === body.name
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => setRunning((r) => !r)}>
            {running ? <Pause /> : <Play />} {running ? "Pause" : "Play"}
          </Button>
          <Button variant="outline" size="sm" onClick={restart}>
            <RotateCcw /> Reset
          </Button>
          <Button
            variant={trace ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setTrace((t) => !t)}
            aria-pressed={trace}
          >
            Trace
          </Button>
        </div>
      </div>
    </div>
  );
}
