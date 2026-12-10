import type { Metadata } from "next";
import { experiments } from "@/content/lab";
import { Container, ExperimentCard, PageHeader } from "@/components/cards";

export const metadata: Metadata = {
  title: "Lab",
  description: "Small interactive experiments: agentic UI, physics, design tokens.",
};

export default function LabPage() {
  const visible = experiments.filter((e) => !e.hidden);
  const hidden = experiments.find((e) => e.hidden);

  return (
    <Container>
      <PageHeader eyebrow={`Lab · ${visible.length} experiments`} title="On the bench">
        <p>
          Small, working experiments — each one a question I wanted to answer with code rather than words.
          They all run right here in the page.
        </p>
      </PageHeader>
      <div data-bp="ExperimentGrid" className="grid gap-4 sm:grid-cols-2">
        {visible.map((e) => (
          <ExperimentCard key={e.slug} experiment={e} />
        ))}
        {hidden && <ExperimentCard experiment={hidden} locked />}
      </div>
    </Container>
  );
}
