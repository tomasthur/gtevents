import { cx } from "@/lib/cx";

type SectionLabelProps = {
  children: string;
  id?: string;
  as?: "h2" | "p";
  className?: string;
};

/** Full-width hairline that ends in a small serif caption. */
export function SectionLabel({ children, id, as: Tag = "p", className }: SectionLabelProps) {
  return (
    <div className={cx("flex items-center gap-6", className)}>
      <span aria-hidden="true" className="reveal-line h-px flex-1 origin-left bg-border-strong" />
      <Tag id={id} className="font-serif text-[0.95rem] text-muted">
        {children}
      </Tag>
    </div>
  );
}
