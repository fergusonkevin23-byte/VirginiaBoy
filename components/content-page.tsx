import type { ReactNode } from "react";

export function ContentPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="page-narrow">
      <p className="placeholder-note">
        Placeholder copy. This page is filler until final text is written.
      </p>
      <h1>{title}</h1>
      <div className="mt-6 space-y-4 text-sm leading-6">{children}</div>
    </article>
  );
}
