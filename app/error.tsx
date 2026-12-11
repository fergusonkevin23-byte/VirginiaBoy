"use client";

import { Container } from "@/components/container";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main" tabIndex={-1}>
      <Container className="py-section">
        <h1 className="text-4xl">Something went wrong</h1>
        <p className="mt-4 max-w-lg text-muted">
          The page could not be loaded. You can try again.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-6 inline-flex h-11 items-center bg-accent px-4 text-sm text-accent-foreground"
        >
          Try again
        </button>
      </Container>
    </main>
  );
}
