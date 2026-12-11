"use client";

import { useState, type ReactNode } from "react";

import { cx } from "@/lib/cx";

type BrowseItem = {
  slug: string;
  specializations: readonly string[];
  card: ReactNode;
};

type ModeratorsBrowseProps = {
  items: readonly BrowseItem[];
  filters: readonly { id: string; label: string }[];
};

export function ModeratorsBrowse({ items, filters }: ModeratorsBrowseProps) {
  const [active, setActive] = useState<string | null>(null);
  const visible = active ? items.filter((item) => item.specializations.includes(active)) : items;
  const options = [{ id: null, label: "Všetci" }, ...filters];

  return (
    <>
      {items.length > 1 && filters.length > 1 ? (
        <div role="group" aria-label="Filter podľa typu podujatia" className="mb-14">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {options.map((option) => {
              const selected = option.id === active;
              return (
                <li key={option.id ?? "all"}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(option.id)}
                    className={cx(
                      "relative inline-flex py-2 font-display text-[0.78rem] tracking-[0.2em] uppercase transition-colors duration-200 motion-reduce:transition-none",
                      selected ? "text-foreground" : "text-muted hover:text-foreground",
                    )}
                  >
                    {option.label}
                    <span
                      aria-hidden="true"
                      className={cx(
                        "absolute bottom-0 left-0 h-0.5 w-5 bg-accent transition-opacity duration-200",
                        selected ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
          <p aria-live="polite" className="mt-4 font-serif text-sm text-silver">
            {visible.length === 1 ? "1 moderátor" : `${visible.length} moderátori`}
          </p>
        </div>
      ) : null}

      <ul className="grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <li key={item.slug}>{item.card}</li>
        ))}
      </ul>
    </>
  );
}
