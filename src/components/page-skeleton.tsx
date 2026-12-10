export function PageSkeleton() {
  return (
    <div aria-busy className="mx-auto flex max-w-[68ch] animate-pulse flex-col gap-5 pt-14 sm:pt-20">
      <div className="h-4 w-24 rounded bg-muted" />
      <div className="h-12 w-4/5 rounded bg-muted" />
      <div className="h-5 w-full rounded bg-muted" />
      <div className="h-5 w-2/3 rounded bg-muted" />
      <div className="mt-8 h-64 w-full rounded-xl bg-muted/70" />
    </div>
  );
}
