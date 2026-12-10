import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { featuredProjectSlugs, getProject, type Project } from "@/content/projects";
import { getNotes } from "@/lib/notes";
import { buttonVariants } from "@/components/ui/button";
import { Container, Eyebrow, NoteRow, ProjectCard, SectionHeading } from "@/components/cards";
import { IntentToUI } from "@/components/lab/intent-to-ui";

export default async function HomePage() {
  const notes = (await getNotes()).slice(0, 4);
  const featured = featuredProjectSlugs.map(getProject).filter(Boolean) as Project[];

  return (
    <Container>
      <section
        data-bp="Hero"
        data-bp-note="Headline in Newsreader; everything else in Geist. One serif, one sans, one mono."
        className="flex flex-col gap-7 pt-16 pb-20 sm:pt-28 sm:pb-28"
      >
        <Eyebrow>
          {profile.role} · {profile.location}
        </Eyebrow>
        <h1 className="max-w-[18ch] font-serif text-5xl leading-[1.04] tracking-tight text-balance sm:text-7xl">
          I build the parts other engineers build with.
        </h1>
        <p className="max-w-[58ch] text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
          {profile.intro}
        </p>

        <div
          data-bp="NowLine"
          className="flex max-w-[64ch] items-start gap-3 rounded-lg border border-border/80 bg-card/70 px-4 py-3 text-sm leading-relaxed"
        >
          <span className="relative mt-1.5 flex size-2 shrink-0">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-stage-shipped opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-stage-shipped" />
          </span>
          <p>
            <span className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
              Now ·{" "}
            </span>
            {profile.now}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/notes" className={buttonVariants({ size: "lg", className: "px-4" })}>
            Read the notebook <ArrowRight />
          </Link>
          <Link
            href="/about"
            className={buttonVariants({ size: "lg", variant: "outline", className: "px-4" })}
          >
            About &amp; CV
          </Link>
        </div>
      </section>

      <section data-bp="OnTheBench" className="mb-24">
        <SectionHeading title="On the bench" href="/lab" linkLabel="All experiments" />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <div className="flex flex-col gap-3">
            <Eyebrow>Experiment · Agentic UI</Eyebrow>
            <h3 className="font-serif text-3xl tracking-tight">Intent → UI</h3>
            <p className="leading-relaxed text-muted-foreground">
              Say what you want in plain words. Instead of acting on it straight away, the interface answers
              with a structured form you can check and correct. It&rsquo;s a small version of the pattern
              I&rsquo;ve been prototyping for agentic products.
            </p>
            <Link
              href="/notes/intent-then-confirm"
              className="group mt-1 inline-flex items-center gap-1 text-sm text-primary"
            >
              Why this pattern{" "}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <IntentToUI compact />
        </div>
      </section>

      <section data-bp="RecentNotes" className="mb-24">
        <SectionHeading title="Recently tended" href="/notes" linkLabel="All notes" />
        <ul className="flex flex-col">
          {notes.map((note) => (
            <NoteRow key={note.slug} note={note} />
          ))}
        </ul>
      </section>

      <section data-bp="SelectedWork">
        <SectionHeading title="Selected work" href="/projects" linkLabel="All projects" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </Container>
  );
}
