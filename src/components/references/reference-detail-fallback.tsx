import { Container } from "@/components/ui/container";

export function ReferenceDetailFallback() {
  return (
    <Container className="py-section" aria-busy="true" aria-live="polite">
      <p className="text-sm tracking-brand text-silver uppercase">Referencie</p>
      <p className="mt-5 font-display text-heading tracking-display text-muted">Načítavam…</p>
    </Container>
  );
}
