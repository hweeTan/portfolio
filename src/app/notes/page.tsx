import type { Metadata } from "next";
import { getNotes, stages, type Stage } from "@/lib/notes";
import { Container, NoteRow, PageHeader, StageBadge } from "@/components/cards";

export const metadata: Metadata = {
  title: "Notes",
  description: "A working notebook on frontend engineering, design systems and agentic workflows.",
};

export default async function NotesPage() {
  const notes = await getNotes();

  return (
    <Container>
      <PageHeader eyebrow={`Notebook · ${notes.length} notes`} title="Notes from the workbench">
        <p>
          Thinking in progress, not finished articles. Each note is marked by how settled it is, and gets
          tended when I learn something new.
        </p>
      </PageHeader>

      <dl className="mb-10 flex flex-wrap gap-x-8 gap-y-3 border-y border-border/70 py-4">
        {(Object.keys(stages) as Stage[]).map((s) => (
          <div key={s} className="flex items-center gap-3">
            <dt>
              <StageBadge stage={s} />
            </dt>
            <dd className="text-sm text-muted-foreground">{stages[s].description}</dd>
          </div>
        ))}
      </dl>

      <ul data-bp="NoteList" className="flex flex-col">
        {notes.map((note) => (
          <NoteRow key={note.slug} note={note} />
        ))}
      </ul>
    </Container>
  );
}
