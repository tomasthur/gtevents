import { Container } from "@/components/ui/container";
import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <Container className="py-8">
        <p className="text-center font-display text-[0.66rem] tracking-[0.28em] text-muted uppercase">
          © {site.name} 2027
        </p>
      </Container>
    </footer>
  );
}
