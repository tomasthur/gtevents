"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import { referencesFilterAllLabel, referencesHref } from "@/config/references-ui";
import type { ReferenceCategoryId } from "@/data/references";
import { cx } from "@/lib/cx";

type FilterItem = {
  id: ReferenceCategoryId | null;
  label: string;
};

type ReferenceFilterProps = {
  categories: readonly FilterItem[];
  activeCategory: ReferenceCategoryId | null;
};

export function ReferenceFilter({ categories, activeCategory }: ReferenceFilterProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const basePath = pathname.startsWith(referencesHref) ? pathname : referencesHref;

  const hrefFor = (id: ReferenceCategoryId | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (id) {
      params.set("kategoria", id);
    } else {
      params.delete("kategoria");
    }
    const query = params.toString();
    return query ? `${basePath}?${query}` : basePath;
  };

  const items: FilterItem[] = [{ id: null, label: referencesFilterAllLabel }, ...categories];

  return (
    <nav aria-label="Filter referencií podľa kategórie">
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
                  "relative text-sm transition-colors duration-200 motion-reduce:transition-none",
                  active ? "text-foreground" : "text-silver hover:text-foreground",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cx(
                    "pointer-events-none absolute inset-x-0 -bottom-1 h-px bg-gold transition-opacity duration-200 motion-reduce:transition-none",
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
