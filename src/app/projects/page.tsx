import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProjectSlugs, projects } from "@/content/projects";
import { Container, PageHeader, ProjectCard, SectionHeading } from "@/components/cards";

export const metadata: Metadata = {
  title: "Projects",
  description: "Component libraries, developer experience, agentic workflows and earlier product work.",
};

export default function ProjectsPage() {
  const recent = projects.filter((p) => p.org.startsWith("Toptal"));
  const earlier = projects.filter((p) => !p.org.startsWith("Toptal"));
  const ordered = [
    ...featuredProjectSlugs.map((s) => recent.find((p) => p.slug === s)!),
    ...recent.filter((p) => !featuredProjectSlugs.includes(p.slug)),
  ];

  return (
    <Container>
      <PageHeader eyebrow="Projects · 2016 — 2026" title="Things I've built and looked after">
        <p>
          Most of my recent work is the kind other engineers stand on: libraries, tooling, pipelines. Earlier,
          it was apps and websites people used directly.
        </p>
      </PageHeader>

      <section data-bp="RecentWork" className="mb-20">
        <SectionHeading title="Toptal, 2019 — 2026" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ordered.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <section data-bp="EarlierWork">
        <SectionHeading title="Earlier work" />
        <ul className="flex flex-col divide-y divide-border/70">
          {earlier.map((p) => (
            <li key={p.slug} className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
              <div className="flex flex-col gap-1">
                <Link
                  href={`/projects/${p.slug}`}
                  className="w-fit font-serif text-xl tracking-tight hover:text-primary"
                >
                  {p.title}
                </Link>
                <p className="text-sm text-muted-foreground">{p.summary}</p>
              </div>
              <div className="flex items-center gap-4 font-mono text-[11px] text-muted-foreground">
                <span>
                  {p.org} · {p.period}
                </span>
                {p.link && (
                  <a
                    href={p.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 hover:text-primary"
                  >
                    {p.link.label} <ArrowUpRight className="size-3" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
