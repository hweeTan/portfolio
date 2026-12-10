import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDate, stages, type NoteMeta, type Stage } from "@/lib/notes";
import type { Project } from "@/content/projects";
import type { Experiment } from "@/content/lab";

const stageDot: Record<Stage, string> = {
  sketch: "bg-stage-sketch",
  prototype: "bg-stage-prototype",
  shipped: "bg-stage-shipped",
};

export function StageBadge({ stage, className }: { stage: Stage; className?: string }) {
  return (
    <span
      title={stages[stage].description}
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide text-muted-foreground uppercase",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", stageDot[stage])} />
      {stages[stage].label}
    </span>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase", className)}>
      {children}
    </p>
  );
}

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header
      data-bp="PageHeader"
      data-bp-note="Measure capped at 60ch so lines stay readable."
      className="flex max-w-[60ch] flex-col gap-4 pt-16 pb-10 sm:pt-24"
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="font-serif text-4xl leading-[1.1] tracking-tight text-balance sm:text-5xl">{title}</h1>
      {children && (
        <div className="text-lg leading-relaxed text-pretty text-muted-foreground">{children}</div>
      )}
    </header>
  );
}

export function SectionHeading({
  title,
  href,
  linkLabel,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-border/70 pb-3">
      <h2 className="font-serif text-2xl tracking-tight">{title}</h2>
      {href && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary"
        >
          {linkLabel}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export function NoteRow({ note }: { note: NoteMeta }) {
  return (
    <li>
      <Link
        href={`/notes/${note.slug}`}
        className="group -mx-3 grid gap-1 rounded-lg px-3 py-4 transition-colors hover:bg-muted/60 sm:grid-cols-[1fr_auto] sm:gap-6"
      >
        <div className="flex flex-col gap-1">
          <span className="font-serif text-xl tracking-tight group-hover:text-primary">{note.title}</span>
          <span className="text-sm leading-relaxed text-muted-foreground">{note.summary}</span>
        </div>
        <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-1.5 sm:pt-1.5">
          <StageBadge stage={note.stage} />
          <span className="font-mono text-[11px] text-muted-foreground">
            Tended {formatDate(note.tended)}
          </span>
        </div>
      </Link>
    </li>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_8px_24px_-12px] hover:shadow-primary/25"
    >
      <Eyebrow>
        {project.org} · {project.period}
      </Eyebrow>
      <h3 className="font-serif text-xl leading-snug tracking-tight text-balance group-hover:text-primary">
        {project.title}
      </h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
        {project.stack.slice(0, 4).map((s) => (
          <li key={s} className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
            {s}
          </li>
        ))}
      </ul>
    </Link>
  );
}

export function ExperimentCard({ experiment, locked }: { experiment: Experiment; locked?: boolean }) {
  if (locked) {
    return (
      <div className="flex h-full flex-col gap-3 rounded-xl border border-dashed border-border p-5 text-muted-foreground">
        <Eyebrow className="flex items-center gap-1.5">
          <Lock className="size-3" /> Locked drawer
        </Eyebrow>
        <h3 className="font-serif text-xl tracking-tight">Something is in here.</h3>
        <p className="text-sm leading-relaxed">
          This drawer opens once you&rsquo;ve read every note in the notebook. The map in the footer keeps
          track.
        </p>
      </div>
    );
  }
  return (
    <Link
      href={`/lab/${experiment.slug}`}
      className="group flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_8px_24px_-12px] hover:shadow-primary/25"
    >
      <Eyebrow>{experiment.tags.join(" · ")}</Eyebrow>
      <h3 className="font-serif text-xl tracking-tight group-hover:text-primary">{experiment.title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{experiment.summary}</p>
      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm text-primary">
        Try it <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-5xl px-5 sm:px-8", className)}>{children}</div>;
}
