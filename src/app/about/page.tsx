import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { Container, Eyebrow } from "@/components/cards";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = {
  title: "About & CV",
  description: `${profile.name} — ${profile.role}. ${profile.focus}.`,
};

const contacts = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", value: "github.com/hweeTan", href: profile.links.github },
  { label: "LinkedIn", value: "linkedin.com/in/huy-tran-67382815a", href: profile.links.linkedin },
  { label: "Behance", value: "behance.net/hweehaha", href: profile.links.behance },
];

function SideHeading({ children }: { children: React.ReactNode }) {
  return <Eyebrow className="mb-3 print:mb-1.5 print:text-[7.5pt] print:text-black">{children}</Eyebrow>;
}

export default function AboutPage() {
  return (
    <Container className="print:max-w-none print:px-0">
      <header
        data-bp="AboutHeader"
        className="flex flex-col gap-4 pt-16 pb-12 sm:pt-24 print:gap-1 print:p-0 print:pb-4"
      >
        <Eyebrow className="print:hidden">About &amp; CV</Eyebrow>
        <h1 className="font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl print:text-[22pt]">
          {profile.name}
        </h1>
        <p className="text-lg text-muted-foreground print:text-[10.5pt] print:text-black">
          {profile.role} · {profile.focus}
        </p>
        <p className="hidden font-mono text-[8pt] print:block">
          {profile.location} · {profile.availability} · {profile.email} · github.com/hweeTan ·
          linkedin.com/in/huy-tran-67382815a
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3 print:hidden">
          <PrintButton />
          <span className="text-sm text-muted-foreground">Prints as a one-page CV.</span>
        </div>
      </header>

      <div
        data-bp="CVLayout"
        data-bp-note="Same content, two layouts: this grid on screen, a one-page A4 sheet in print."
        className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_260px] print:grid-cols-[minmax(0,1fr)_150px] print:gap-6"
      >
        <div className="flex flex-col gap-14 print:gap-4">
          <section className="flex max-w-[64ch] flex-col gap-4 text-lg leading-relaxed print:max-w-none print:gap-1 print:text-[9pt] print:leading-snug">
            {profile.bio.map((p, i) => (
              <p key={i} className={i === 0 ? "" : "text-muted-foreground print:text-black"}>
                {p}
              </p>
            ))}
          </section>

          <section data-bp="Experience">
            <h2 className="mb-6 border-b border-border/70 pb-3 font-serif text-2xl tracking-tight print:mb-2 print:pb-1 print:text-[12pt]">
              Experience
            </h2>
            <ol className="flex flex-col gap-10 print:gap-2.5">
              {profile.experience.map((job) => (
                <li
                  key={job.role + job.org}
                  className="print-tight grid gap-2 sm:grid-cols-[120px_1fr] sm:gap-6 print:grid-cols-[62px_1fr] print:gap-2"
                >
                  <span className="pt-1 font-mono text-[11px] text-muted-foreground print:pt-0 print:text-[7.5pt] print:text-black">
                    {job.period}
                  </span>
                  <div className="flex flex-col gap-2 print:gap-0.5">
                    <div>
                      <h3 className="font-medium print:text-[9.5pt]">{job.role}</h3>
                      <p className="text-sm text-muted-foreground print:text-[8pt] print:text-black">
                        {job.org} · {job.place}
                      </p>
                    </div>
                    <ul className="flex list-disc flex-col gap-1.5 pl-4 text-[15px] leading-relaxed text-muted-foreground marker:text-primary/60 print:gap-0 print:text-[8.5pt] print:leading-snug print:text-black">
                      {job.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="flex flex-col gap-10 text-sm print:gap-3 print:text-[8pt]">
          <section className="print:hidden">
            <SideHeading>Contact</SideHeading>
            <ul className="flex flex-col gap-2">
              {contacts.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className="group inline-flex items-center gap-1 hover:text-primary"
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {c.label}
                    <ArrowUpRight className="size-3 opacity-40 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-muted-foreground">
              {profile.location} · {profile.availability}
            </p>
          </section>

          <section>
            <SideHeading>Skills</SideHeading>
            <dl className="flex flex-col gap-4 print:gap-1.5">
              {profile.skills.map((s) => (
                <div key={s.group}>
                  <dt className="mb-1.5 text-muted-foreground print:mb-0 print:font-medium print:text-black">
                    {s.group}
                  </dt>
                  <dd className="flex flex-wrap gap-1.5 print:block">
                    {s.items.map((item, i) => (
                      <span key={item}>
                        <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] print:bg-transparent print:p-0 print:font-sans print:text-[8pt]">
                          {item}
                        </span>
                        <span className="hidden print:inline">{i < s.items.length - 1 ? ", " : ""}</span>
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <SideHeading>Education</SideHeading>
            <p className="font-medium">{profile.education.degree}</p>
            <p className="text-muted-foreground print:text-black">{profile.education.school}</p>
            <p className="font-mono text-[11px] text-muted-foreground print:text-[7.5pt] print:text-black">
              {profile.education.period}
            </p>
          </section>

          <section>
            <SideHeading>Languages</SideHeading>
            <p>{profile.languages.join(" · ")}</p>
          </section>
        </aside>
      </div>
    </Container>
  );
}
