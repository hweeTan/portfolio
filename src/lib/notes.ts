import fs from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";

export const stages = {
  sketch: { label: "Sketch", description: "Rough thinking, likely to change" },
  prototype: { label: "Prototype", description: "Taking shape, still being tested" },
  shipped: { label: "Shipped", description: "Settled enough to rely on" },
} as const;

export type Stage = keyof typeof stages;

export type NoteMeta = {
  slug: string;
  title: string;
  summary: string;
  stage: Stage;
  planted: string;
  tended: string;
  tags: string[];
};

export type Note = NoteMeta & {
  body: string;
  backlinks: NoteMeta[];
  readingMinutes: number;
};

const NOTES_DIR = path.join(process.cwd(), "content", "notes");
const WIKI_LINK = /\[\[([a-z0-9-]+)\]\]/g;

function toDateString(value: unknown) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? "");
}

const readAll = cache(async () => {
  const files = (await fs.readdir(NOTES_DIR)).filter((f) => f.endsWith(".md"));
  return Promise.all(
    files.map(async (file) => {
      const raw = await fs.readFile(path.join(NOTES_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const meta: NoteMeta = {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title),
        summary: String(data.summary ?? ""),
        stage: (data.stage in stages ? data.stage : "sketch") as Stage,
        planted: toDateString(data.planted),
        tended: toDateString(data.tended),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      };
      return { meta, content };
    }),
  );
});

export async function getNotes(): Promise<NoteMeta[]> {
  const all = await readAll();
  return all.map((n) => n.meta).sort((a, b) => b.tended.localeCompare(a.tended));
}

export async function getNote(slug: string): Promise<Note | undefined> {
  const all = await readAll();
  const entry = all.find((n) => n.meta.slug === slug);
  if (!entry) return undefined;

  const titles = new Map(all.map((n) => [n.meta.slug, n.meta.title]));
  const body = entry.content.replace(WIKI_LINK, (match, target: string) =>
    titles.has(target) ? `[${titles.get(target)}](/notes/${target})` : match,
  );

  const backlinks = all
    .filter(
      (n) =>
        n.meta.slug !== slug && (n.content.includes(`[[${slug}]]`) || n.content.includes(`/notes/${slug})`)),
    )
    .map((n) => n.meta);

  const words = entry.content.split(/\s+/).filter(Boolean).length;
  return { ...entry.meta, body, backlinks, readingMinutes: Math.max(1, Math.round(words / 220)) };
}

export function formatDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
