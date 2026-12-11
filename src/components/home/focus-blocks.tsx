import { BrandGlyph } from "@/components/ui/brand-glyph";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { focusBlocks } from "@/config/home";
import { cx } from "@/lib/cx";

export function FocusBlocks() {
  return (
    <>
      {focusBlocks.map((block, index) => {
        const glyphFirst = index % 2 === 0;
        const headingId = `${block.id}-nadpis`;

        return (
          <section
            key={block.id}
            aria-labelledby={headingId}
            className="overflow-hidden border-b border-border pt-20 md:pt-28"
          >
            <Container>
              <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
                <Reveal
                  variant="rise"
                  delay={80}
                  className={cx(
                    "lg:col-span-4 lg:row-start-1 lg:pb-20",
                    glyphFirst ? "lg:col-start-9" : "lg:col-start-1",
                  )}
                >
                  <h2
                    id={headingId}
                    className="font-display text-[1.3rem] font-medium tracking-[0.05em] uppercase"
                  >
                    {block.title}
                  </h2>
                  <p className="mt-5 text-[0.95rem] leading-[1.8] text-pretty text-muted">
                    {block.body}
                  </p>
                  <Button href={block.href} variant="ghost" className="mt-8">
                    {block.linkLabel}
                  </Button>
                </Reveal>

                <Reveal
                  variant="scale"
                  delay={160}
                  className={cx(
                    "w-[88%] self-center justify-self-center sm:w-[70%] lg:row-start-1 lg:w-full lg:self-start",
                    glyphFirst
                      ? "lg:col-span-7 lg:col-start-1 lg:pl-[4%]"
                      : "lg:col-span-7 lg:col-start-6 lg:pl-[12%]",
                  )}
                >
                  <BrandGlyph letter={block.glyph} />
                </Reveal>
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
}
