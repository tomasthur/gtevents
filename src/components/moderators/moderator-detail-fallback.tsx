import { Container } from "@/components/ui/container";

export function ModeratorDetailFallback() {
  return (
    <Container className="py-section" width="content">
      <p className="text-sm text-muted" aria-live="polite">
        Načítavam profil…
      </p>
    </Container>
  );
}
