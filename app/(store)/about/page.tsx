import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "VirginiaBoy is a clothing brand owned by Everydaycounts.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main" tabIndex={-1}>
      <article className="page-narrow">
        <h1>About</h1>
        <p className="about-copy">
          Placeholder copy. VirginiaBoy is a clothing brand owned by Everydaycounts.
          This paragraph is filler, not a finished mission statement. The clothes,
          photographs, and words will be replaced before the shop opens. Until then
          the pictures on this site are samples, and nothing here is an offer to sell.
        </p>
      </article>
    </main>
  );
}
