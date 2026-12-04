import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-[75vh] items-center justify-center bg-[var(--apple-gray-100)] px-6 pt-28 pb-16 md:pt-24"
    >
      <div className="mx-auto max-w-lg text-center">
        <p className="section-label">404</p>
        <h1 className="mt-3 text-headline font-semibold tracking-tight text-[var(--apple-black)]">
          Page not found.
        </h1>
        <p className="mt-4 text-base text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          You can jump straight to the resume or selected work below.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            asChild
            className="bg-[var(--apple-blue)] text-white hover:bg-[var(--apple-blue-hover)]"
          >
            <Link href="/">One-page resume</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/work">Selected work</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/showcase">Production showcase</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">Contact</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
