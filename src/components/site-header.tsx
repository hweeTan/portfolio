"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { BenchMark } from "@/components/bench-mark";

const nav = [
  { href: "/notes", label: "Notes" },
  { href: "/lab", label: "Lab" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

function NavLinks({ pathname }: { pathname: string | null }) {
  return (
    <ul className="flex items-center gap-0.5 sm:gap-1">
      {nav.map((item) => {
        const active = pathname?.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center rounded-md px-2 pt-1.5 pb-1 text-sm transition-colors sm:px-2.5",
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
              <span
                className={cn(
                  "mx-auto mt-0.5 block h-px bg-primary transition-all",
                  active ? "w-full" : "w-0",
                )}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveNavLinks() {
  return <NavLinks pathname={usePathname()} />;
}

export function SiteHeader() {
  return (
    <header
      data-print-hide
      className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md"
    >
      <div
        data-bp="SiteHeader"
        data-bp-note="Sticky, 56 pt tall — seven grid units."
        className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Link href="/" className="group flex items-center gap-2.5" aria-label="Huy Tran — home">
          <BenchMark className="size-6 text-primary transition-transform group-hover:-rotate-6" />
          <span className="hidden font-serif text-lg sm:inline">Huy Tran</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          <Suspense fallback={<NavLinks pathname={null} />}>
            <ActiveNavLinks />
          </Suspense>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
