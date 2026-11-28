import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="tone-base py-30 text-center">
      <Container>
        <p className="text-base font-semibold text-muted">404</p>
        <h1 className="mt-3 text-headline text-balance">This page doesn&apos;t exist.</h1>
        <p className="mx-auto mt-5 max-w-xl text-subhead text-muted">But your next project could. Let&apos;s talk.</p>
        <Button href="/" size="lg" className="mt-10">
          Back to home
        </Button>
      </Container>
    </section>
  );
}
