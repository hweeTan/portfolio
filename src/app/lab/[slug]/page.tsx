import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { experiments, getExperiment } from "@/content/lab";
import { getProject } from "@/content/projects";
import { getNotes } from "@/lib/notes";
import { Container, Eyebrow } from "@/components/cards";
import { IntentToUI } from "@/components/lab/intent-to-ui";
import { Pendulum } from "@/components/lab/pendulum";
import { TypeScale } from "@/components/lab/type-scale";
import { DraftingGate } from "@/components/lab/drafting-gate";
import { PageSkeleton } from "@/components/page-skeleton";
import { Suspense } from "react";

export function generateStaticParams() {
  return experiments.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/lab/[slug]">): Promise<Metadata> {
  const experiment = getExperiment((await params).slug);
  if (!experiment) return {};
  return experiment.hidden
    ? { title: "A locked drawer", robots: { index: false } }
    : { title: experiment.title, description: experiment.summary };
}

async function Bench({ slug }: { slug: string }) {
  switch (slug) {
    case "intent-to-ui":
      return <IntentToUI />;
    case "pendulum":
      return <Pendulum />;
    case "type-scale":
      return <TypeScale />;
    case "drafting-table": {
      const notes = await getNotes();
      return <DraftingGate notes={notes.map(({ slug, title }) => ({ slug, title }))} />;
    }
    default:
      return null;
  }
}

export default function ExperimentPage({ params }: PageProps<"/lab/[slug]">) {
  return (
    <Container>
      <Suspense fallback={<PageSkeleton />}>
        <ExperimentContent params={params} />
      </Suspense>
    </Container>
  );
}

async function ExperimentContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const experiment = getExperiment(slug);
  if (!experiment) notFound();

  const project = experiment.relatedProject ? getProject(experiment.relatedProject) : undefined;

  return (
    <>
      <header data-bp="ExperimentHeader" className="flex max-w-[64ch] flex-col gap-4 pt-14 pb-10 sm:pt-20">
        <Link
          href="/lab"
          className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" /> Lab
        </Link>
        <Eyebrow>{experiment.tags.join(" · ")}</Eyebrow>
        <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">{experiment.title}</h1>
        <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{experiment.summary}</p>
      </header>

      <Bench slug={experiment.slug} />

      <section
        data-bp="HowItWorks"
        className="mt-14 grid gap-8 border-t border-border/70 pt-8 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
      >
        <div className="flex flex-col gap-3">
          <Eyebrow>How it works</Eyebrow>
          <p className="max-w-[64ch] leading-relaxed text-muted-foreground">{experiment.howItWorks}</p>
        </div>
        {(experiment.relatedNote || project) && (
          <div className="flex flex-col gap-3">
            <Eyebrow>Related</Eyebrow>
            <ul className="flex flex-col gap-2 text-sm">
              {experiment.relatedNote && (
                <li>
                  <Link
                    href={`/notes/${experiment.relatedNote}`}
                    className="group inline-flex items-center gap-1 text-primary"
                  >
                    The note behind it
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              )}
              {project && (
                <li>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group inline-flex items-center gap-1 text-primary"
                  >
                    {project.title}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              )}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
