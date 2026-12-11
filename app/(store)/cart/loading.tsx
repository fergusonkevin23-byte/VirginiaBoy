import { Container } from "@/components/container";

export default function CartLoading() {
  return (
    <main id="main" tabIndex={-1}>
      <Container className="py-section">
        <h1 className="text-4xl">Cart</h1>
        <p className="mt-6 text-muted" role="status">
          Loading your cart.
        </p>
      </Container>
    </main>
  );
}
