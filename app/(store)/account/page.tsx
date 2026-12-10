import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in / Register",
  description: "VirginiaBoy accounts are coming soon.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/account" },
};

export default function AccountPage() {
  return (
    <main id="main" tabIndex={-1}>
      <article className="page-narrow">
        <h1>Log in / Register</h1>
        <p className="about-copy">
          Accounts are coming soon. This page does not collect a name, email, or
          password.
        </p>
      </article>
    </main>
  );
}
