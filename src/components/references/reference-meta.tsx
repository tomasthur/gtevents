import { referenceMissingField } from "@/config/references-ui";
import { getCategoryLabel } from "@/data/references";
import type { EventReference } from "@/data/references";

type ReferenceMetaProps = {
  reference: EventReference;
  className?: string;
};

export function ReferenceMeta({ reference, className }: ReferenceMetaProps) {
  const items = [
    { label: "Kategória", value: getCategoryLabel(reference.category) },
    { label: "Miesto", value: reference.location ?? referenceMissingField },
    { label: "Rok", value: reference.year ? String(reference.year) : referenceMissingField },
  ];

  return (
    <dl className={className}>
      {items.map((item) => (
        <div key={item.label} className="border-t border-border py-4 first:border-t-0 first:pt-0">
          <dt className="text-xs font-medium tracking-brand text-silver uppercase">{item.label}</dt>
          <dd className="mt-2 text-foreground">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
