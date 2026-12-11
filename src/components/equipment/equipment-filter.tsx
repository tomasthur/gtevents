"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import { equipmentFilterAllLabel, equipmentHref } from "@/config/equipment-ui";
import type { EquipmentCategoryId } from "@/data/equipment";
import { cx } from "@/lib/cx";

type FilterItem = {
  id: EquipmentCategoryId | null;
  label: string;
};

type EquipmentFilterProps = {
  categories: readonly FilterItem[];
  activeCategory: EquipmentCategoryId | null;
};

export function EquipmentFilter({ categories, activeCategory }: EquipmentFilterProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const basePath = pathname.startsWith(equipmentHref) ? pathname : equipmentHref;

  const hrefFor = (id: EquipmentCategoryId | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (id) {
      params.set("kategoria", id);
    } else {
      params.delete("kategoria");
    }
    const query = params.toString();
    return query ? `${basePath}?${query}` : basePath;
  };

  const items: FilterItem[] = [{ id: null, label: equipmentFilterAllLabel }, ...categories];

  return (
    <nav aria-label="Filter techniky podľa kategórie">
      <ul className="flex flex-wrap gap-x-6 gap-y-3">
        {items.map((item) => {
          const active = item.id === activeCategory;
          return (
            <li key={item.id ?? "all"}>
              <Link
                href={hrefFor(item.id)}
                scroll={false}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "relative inline-flex py-2 font-display text-[0.78rem] tracking-[0.2em] uppercase transition-colors duration-200 motion-reduce:transition-none",
                  active ? "text-foreground" : "text-silver hover:text-foreground",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cx(
                    "pointer-events-none absolute bottom-0 left-0 h-0.5 w-5 bg-accent transition-opacity duration-200 motion-reduce:transition-none",
                    active ? "opacity-100" : "opacity-0",
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
