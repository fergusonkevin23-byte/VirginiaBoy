import type { ReactNode } from "react";
import { Container } from "@/components/container";

export function ContentPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Container className="py-section">
      <article className="max-w-2xl">
        <p className="border border-border bg-surface px-4 py-3 text-sm text-muted">
          <strong className="font-medium text-foreground">Placeholder copy. </strong>
          This page is filler until final brand and legal text is written.
        </p>
        <h1 className="mt-6 text-4xl">{title}</h1>
        <div className="mt-6 space-y-4 text-base leading-7">{children}</div>
      </article>
    </Container>
  );
}
