import Link from "next/link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1}>
      <Container className="py-section">
        <h1 className="text-4xl">Page not found</h1>
        <p className="mt-4 max-w-lg text-muted">
          That page is not in the shop. The catalog may still be sample data.
        </p>
        <Link href="/collections/all" className="mt-6 inline-flex text-sm underline">
          Browse the catalog
        </Link>
      </Container>
    </main>
  );
}
