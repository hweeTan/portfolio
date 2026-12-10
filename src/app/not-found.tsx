import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/cards";

export default function NotFound() {
  return (
    <Container>
      <section className="flex flex-col items-start gap-5 py-28">
        <Eyebrow>404 · Not on the bench</Eyebrow>
        <h1 className="max-w-[20ch] font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
          Nothing has been built here yet.
        </h1>
        <p className="max-w-[52ch] text-lg text-muted-foreground">
          The page you were looking for doesn&rsquo;t exist, or it moved. The notebook and the lab are good
          places to pick up again.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/notes" className={buttonVariants({ size: "lg", className: "px-4" })}>
            Open the notebook
          </Link>
          <Link href="/" className={buttonVariants({ size: "lg", variant: "outline", className: "px-4" })}>
            Back to the start
          </Link>
        </div>
      </section>
    </Container>
  );
}
