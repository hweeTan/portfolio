import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { formatDate, getNote, getNotes } from "@/lib/notes";
import { Container, Eyebrow, StageBadge } from "@/components/cards";
import { Markdown } from "@/components/markdown";
import { MarkExplored } from "@/components/explorer-map";
import { PageSkeleton } from "@/components/page-skeleton";
import { Suspense } from "react";

export async function generateStaticParams() {
  const notes = await getNotes();
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const note = await getNote((await params).slug);
  return note ? { title: note.title, description: note.summary } : {};
}

export default function NotePage({ params }: PageProps<"/notes/[slug]">) {
  return (
    <Container>
      <Suspense fallback={<PageSkeleton />}>
        <NoteContent params={params} />
      </Suspense>
    </Container>
  );
}

async function NoteContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = await getNote(slug);
  if (!note) notFound();

  return (
    <>
      <MarkExplored slug={note.slug} />
      <article className="mx-auto max-w-[68ch]">
        <header
          data-bp="NoteHeader"
          className="flex flex-col gap-5 border-b border-border/70 pt-14 pb-8 sm:pt-20"
        >
          <Link
            href="/notes"
            className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" /> Notebook
          </Link>
          <h1 className="font-serif text-4xl leading-[1.1] tracking-tight text-balance sm:text-5xl">
            {note.title}
          </h1>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{note.summary}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-muted-foreground">
            <StageBadge stage={note.stage} />
            <span>Planted {formatDate(note.planted)}</span>
            <span>Tended {formatDate(note.tended)}</span>
            <span>{note.readingMinutes} min read</span>
          </div>
        </header>

        <div
          data-bp="NoteBody"
          data-bp-note="68ch measure, 1.75 line height — about 12 words a line."
          className="py-10"
        >
          <Markdown>{note.body}</Markdown>
        </div>

        <footer className="flex flex-col gap-6 border-t border-border/70 pt-8">
          {note.tags.length > 0 && (
            <ul className="flex flex-wrap gap-1.5">
              {note.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  #{t}
                </li>
              ))}
            </ul>
          )}
          {note.backlinks.length > 0 && (
            <section data-bp="Backlinks" className="flex flex-col gap-3">
              <Eyebrow>Linked from</Eyebrow>
              <ul className="grid gap-3 sm:grid-cols-2">
                {note.backlinks.map((b) => (
                  <li key={b.slug}>
                    <Link
                      href={`/notes/${b.slug}`}
                      className="group flex h-full flex-col gap-1 rounded-lg border border-border p-4 transition-colors hover:border-primary/40"
                    >
                      <span className="font-serif text-lg tracking-tight group-hover:text-primary">
                        {b.title}
                      </span>
                      <span className="text-sm text-muted-foreground">{b.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </footer>
      </article>
    </>
  );
}
