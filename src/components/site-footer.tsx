import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { getNotes } from "@/lib/notes";
import { ExplorerMap } from "@/components/explorer-map";
import { BlueprintButton } from "@/components/blueprint-button";

const elsewhere = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Behance", href: profile.links.behance },
];

export async function SiteFooter() {
  const notes = await getNotes();

  return (
    <footer data-print-hide className="mt-24 border-t border-border/60">
      <div
        data-bp="SiteFooter"
        className="mx-auto grid max-w-5xl gap-10 px-5 py-12 sm:grid-cols-[1.4fr_1fr] sm:px-8"
      >
        <ExplorerMap notes={notes.map(({ slug, title }) => ({ slug, title }))} />

        <div className="flex flex-col gap-2.5">
          <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">Elsewhere</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {elsewhere.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="group inline-flex items-center gap-0.5 text-foreground/80 hover:text-primary"
                  {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {link.label}
                  <ArrowUpRight className="size-3 opacity-40 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground sm:col-span-2">
          Set in Newsreader, Geist and Geist Mono. Built with Next.js on an 8-point grid in {profile.location}
          . <BlueprintButton />.
        </p>
      </div>
    </footer>
  );
}
