import { EquipmentMedia } from "@/components/equipment/equipment-media";
import {
  equipmentMissingManufacturer,
  equipmentSampleBadge,
} from "@/config/equipment-ui";
import {
  getEquipmentCategoryLabel,
  getEquipmentDisplayName,
  isIndependentRentalEnabled,
  type EquipmentItem,
} from "@/data/equipment";

type EquipmentCardProps = {
  item: EquipmentItem;
  priority?: boolean;
};

export function EquipmentCard({ item, priority = false }: EquipmentCardProps) {
  const isSample = item.status === "sample";
  const showRental = isIndependentRentalEnabled() && Boolean(item.rental?.note);

  return (
    <article className="flex h-full flex-col">
      <EquipmentMedia
        src={item.image?.src ?? null}
        alt={item.image?.alt ?? getEquipmentDisplayName(item)}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
        priority={priority}
        mediaClassName="aspect-[4/3]"
      />
      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="font-serif text-[0.95rem] text-muted">
          {getEquipmentCategoryLabel(item.category)}
        </p>
        {isSample ? (
          <span className="font-display text-[0.66rem] tracking-[0.24em] text-accent uppercase">
            {equipmentSampleBadge}
          </span>
        ) : null}
      </div>
      <h3 className="mt-3 font-display text-[1.6rem] leading-[1.05] font-medium text-balance uppercase">
        {getEquipmentDisplayName(item)}
      </h3>
      <p className="mt-2 text-sm text-muted">
        {item.manufacturer ?? equipmentMissingManufacturer}
      </p>
      <p className="mt-4 text-pretty text-muted">{item.description}</p>
      {item.specifications.length > 0 ? (
        <dl className="mt-6 space-y-3">
          {item.specifications.map((spec) => (
            <div key={spec.label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-3 text-sm">
              <dt className="text-muted">{spec.label}</dt>
              <dd className="text-foreground">{spec.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {item.useCases.length > 0 ? (
        <div className="mt-6">
          <p className="font-serif text-[0.95rem] text-muted">Typické použitie</p>
          <ul className="mt-3 space-y-1 text-sm text-foreground">
            {item.useCases.map((useCase) => (
              <li key={useCase}>{useCase}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {item.availability?.note ? (
        <p className="mt-6 text-sm text-foreground">
          <span className="text-muted">Dostupnosť: </span>
          {item.availability.note}
        </p>
      ) : null}
      {showRental && item.rental ? (
        <p className="mt-3 text-sm text-foreground">
          <span className="text-muted">Prenájom: </span>
          {item.rental.note}
        </p>
      ) : null}
    </article>
  );
}
