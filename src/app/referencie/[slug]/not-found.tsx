import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { referencesHref } from "@/config/references-ui";

export default function ReferenceNotFound() {
  return (
    <Container className="py-section" width="narrow">
      <SectionHeading
        as="h1"
        eyebrow="404"
        title="Referencia sa nenašla"
        lede="Tento záznam v portfóliu neexistuje alebo ešte nie je zverejnený."
      />
      <div className="mt-10 flex flex-wrap gap-4">
        <Button href={referencesHref} variant="inquiry">
          Späť na referencie
        </Button>
        <Button href="/" variant="secondary">
          Úvod
        </Button>
      </div>
    </Container>
  );
}
