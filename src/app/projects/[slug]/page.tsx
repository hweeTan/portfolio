import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { getExperiment } from "@/content/lab";
import { getNotes } from "@/lib/notes";
import { Container, Eyebrow } from "@/components/cards";
import { PageSkeleton } from "@/components/page-skeleton";
import { Suspense } from "react";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-border/70 py-8 sm:grid-cols-[160px_1fr] sm:gap-8">
      <Eyebrow className="pt-1">{label}</Eyebrow>
      <div className="max-w-[62ch] leading-relaxed">{children}</div>
    </section>
  );
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Container>
      <Suspense fallback={<PageSkeleton />}>
        <ProjectContent params={params} />
      </Suspense>
    </Container>
  );
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const notes = await getNotes();
  const relatedNotes = notes.filter((n) => project.related?.notes?.includes(n.slug));
  const relatedLab = (project.related?.lab ?? []).map(getExperiment).filter((e) => e && !e.hidden);

  return (
    <article className="mx-auto max-w-4xl">
      <header data-bp="ProjectHeader" className="flex flex-col gap-5 pt-14 pb-10 sm:pt-20">
        <Link
          href="/projects"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" /> Projects
        </Link>
        <Eyebrow>
          {project.org} · {project.period}
        </Eyebrow>
        <h1 className="max-w-[22ch] font-serif text-4xl leading-[1.1] tracking-tight text-balance sm:text-5xl">
          {project.title}
        </h1>
        <p className="max-w-[60ch] text-lg leading-relaxed text-pretty text-muted-foreground">
          {project.summary}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
            >
              {s}
            </span>
          ))}
          {project.link && (
            <a
              href={project.link.href}
              target="_blank"
              rel="noreferrer"
              className="ml-1 inline-flex items-center gap-0.5 text-sm text-primary hover:underline"
            >
              {project.link.label} <ArrowUpRight className="size-3.5" />
            </a>
          )}
        </div>
      </header>

      <div data-bp="CaseStudy" data-bp-note="Label column 160 pt, text column capped at 62ch.">
        <Section label="Context">
          <p>{project.context}</p>
        </Section>
        <Section label="What I built">
          <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-primary">
            {project.built.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </Section>
        <Section label="The hard part">
          <p>{project.hardPart}</p>
        </Section>
        <Section label="Outcome">
          <p>{project.outcome}</p>
        </Section>
        {(relatedNotes.length > 0 || relatedLab.length > 0) && (
          <Section label="Related">
            <ul className="flex flex-col gap-2">
              {relatedNotes.map((n) => (
                <li key={n.slug}>
                  <Link
                    href={`/notes/${n.slug}`}
                    className="group inline-flex items-center gap-1 text-primary"
                  >
                    Note: {n.title}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
              {relatedLab.map((e) => (
                <li key={e!.slug}>
                  <Link
                    href={`/lab/${e!.slug}`}
                    className="group inline-flex items-center gap-1 text-primary"
                  >
                    Lab: {e!.title}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>
    </article>
  );
}
