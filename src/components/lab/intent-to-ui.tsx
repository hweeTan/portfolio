"use client";

import { useState, useSyncExternalStore } from "react";
import { Check, CornerDownLeft, RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { actions, durations, parseIntent, type FieldKey, type Intent } from "@/lib/intent";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const examples = [
  "Book a 30 minute call with Anna next Tuesday at 3pm about the Q1 roadmap",
  "Remind me to review the auto-merge report tomorrow morning",
  "Move the design review with Mikko to Friday afternoon",
];

const fieldMeta: Record<FieldKey, { label: string; tint: string }> = {
  action: { label: "Action", tint: "bg-primary/15 decoration-primary" },
  person: { label: "With", tint: "bg-stage-shipped/20 decoration-stage-shipped" },
  date: { label: "Date", tint: "bg-stage-sketch/25 decoration-stage-sketch" },
  time: { label: "Time", tint: "bg-stage-sketch/25 decoration-stage-sketch" },
  duration: { label: "Duration", tint: "bg-blueprint/15 decoration-blueprint" },
  topic: { label: "About", tint: "bg-muted-foreground/15 decoration-muted-foreground" },
};

type Values = Omit<Intent, "spans">;

const noop = () => () => {};
const todayKey = () => new Date().toDateString();

function Highlighted({ text, intent }: { text: string; intent: Intent }) {
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  intent.spans.forEach((s, i) => {
    if (s.start > cursor) parts.push(text.slice(cursor, s.start));
    parts.push(
      <mark
        key={i}
        title={fieldMeta[s.field].label}
        className={cn(
          "rounded-sm px-0.5 text-foreground underline decoration-2 underline-offset-4",
          fieldMeta[s.field].tint,
        )}
      >
        {text.slice(s.start, s.end)}
      </mark>,
    );
    cursor = s.end;
  });
  parts.push(text.slice(cursor));
  return <p className="text-sm leading-7 text-muted-foreground">{parts}</p>;
}

function Field({
  label,
  missing,
  children,
  hint,
}: {
  label: string;
  missing: boolean;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex items-center justify-between font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
        {label}
        {missing && <span className="text-stage-sketch normal-case">not mentioned</span>}
      </span>
      {children}
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

function describeDate(value: string) {
  if (!value) return undefined;
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export function IntentToUI({ compact = false }: { compact?: boolean }) {
  const today = useSyncExternalStore(noop, todayKey, () => null);
  const [text, setText] = useState(examples[0]);
  const [edits, setEdits] = useState<{ text: string; values: Partial<Values> }>({ text: "", values: {} });
  const [confirmed, setConfirmed] = useState<Values | null>(null);

  const parsed = today ? parseIntent(text, new Date(today)) : null;
  const values: Values | null = parsed ? { ...parsed, ...(edits.text === text ? edits.values : {}) } : null;

  const update = (key: keyof Values, value: string) =>
    setEdits((prev) => ({ text, values: { ...(prev.text === text ? prev.values : {}), [key]: value } }));

  const reset = (next: string) => {
    setText(next);
    setConfirmed(null);
  };

  return (
    <div className="flex flex-col gap-5" data-bp="IntentToUI">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col gap-3"
        aria-label="Describe what you want"
      >
        <div className="relative">
          <Sparkles className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-primary" />
          <Input
            value={text}
            onChange={(e) => reset(e.target.value)}
            placeholder="Say what you want, e.g. ‘lunch with Sara on Friday at noon’"
            className="h-11 pr-10 pl-9 text-base sm:text-sm"
            aria-label="Intent"
          />
          <CornerDownLeft className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground/60" />
        </div>
        {!compact && (
          <div className="flex flex-wrap gap-2">
            {examples.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => reset(ex)}
                className={cn(
                  "rounded-full border px-3 py-1 text-left text-xs transition-colors",
                  ex === text
                    ? "border-primary/50 bg-accent text-accent-foreground"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {ex}
              </button>
            ))}
          </div>
        )}
      </form>

      {!values || !parsed ? (
        <div className="h-64 animate-pulse rounded-xl border border-border bg-muted/40" />
      ) : !text.trim() ? (
        <div className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
          Type a request above — a meeting, a reminder, a message — and a form will appear here.
        </div>
      ) : confirmed ? (
        <div className="flex flex-col items-start gap-4 rounded-xl border border-stage-shipped/40 bg-stage-shipped/5 p-6">
          <span className="flex items-center gap-2 font-mono text-[11px] tracking-wide text-stage-shipped uppercase">
            <Check className="size-3.5" /> Confirmed
          </span>
          <p className="font-serif text-xl leading-snug">
            {confirmed.action || "Done"}
            {confirmed.person && ` with ${confirmed.person}`}
            {confirmed.date && `, ${describeDate(confirmed.date)}`}
            {confirmed.time && ` at ${confirmed.time}`}
            {confirmed.duration && ` for ${confirmed.duration} minutes`}
            {confirmed.topic && ` — “${confirmed.topic}”`}.
          </p>
          <p className="text-xs text-muted-foreground">
            Nothing was actually booked. This bench only demonstrates the pattern.
          </p>
          <Button variant="outline" size="sm" onClick={() => setConfirmed(null)}>
            <RotateCcw /> Edit again
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5 sm:p-6">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
              What I understood
            </span>
            <Highlighted text={text} intent={parsed} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Action" missing={!values.action}>
              <Select value={values.action || null} onValueChange={(v) => update("action", String(v ?? ""))}>
                <SelectTrigger className="h-9 w-full">
                  <SelectValue placeholder="Choose an action" />
                </SelectTrigger>
                <SelectContent>
                  {actions.map((a) => (
                    <SelectItem key={a} value={a}>
                      {a}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="With" missing={!values.person}>
              <Input
                value={values.person}
                onChange={(e) => update("person", e.target.value)}
                placeholder="Who?"
                className="h-9"
              />
            </Field>
            <Field label="Date" missing={!values.date} hint={describeDate(values.date)}>
              <Input
                type="date"
                value={values.date}
                onChange={(e) => update("date", e.target.value)}
                className="h-9"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Time" missing={!values.time}>
                <Input
                  type="time"
                  value={values.time}
                  onChange={(e) => update("time", e.target.value)}
                  className="h-9"
                />
              </Field>
              <Field label="Length" missing={!values.duration}>
                <Select
                  value={values.duration || null}
                  onValueChange={(v) => update("duration", String(v ?? ""))}
                  items={durations.map((d) => ({ value: d, label: `${d} min` }))}
                >
                  <SelectTrigger className="h-9 w-full">
                    <SelectValue placeholder="—" />
                  </SelectTrigger>
                  <SelectContent>
                    {durations.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d} min
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="About" missing={!values.topic}>
                <Input
                  value={values.topic}
                  onChange={(e) => update("topic", e.target.value)}
                  placeholder="What is it about?"
                  className="h-9"
                />
              </Field>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <p className="text-xs text-muted-foreground">Nothing happens until you confirm.</p>
            <Button onClick={() => setConfirmed(values)} disabled={!values.action}>
              <Check /> Confirm
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
