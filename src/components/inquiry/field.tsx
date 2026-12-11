import type { ReactNode } from "react";

import { cx } from "@/lib/cx";

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
};

export function Field({ id, label, required = false, hint, error, children, className }: FieldProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className={cx("space-y-2", className)}>
      <label
        htmlFor={id}
        className="block font-display text-[0.7rem] tracking-[0.24em] text-muted uppercase"
      >
        {label}
        {required ? <span className="text-accent"> *</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-sm text-accent-bright">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const inquiryControlClassName = cx(
  "w-full min-h-12 border-0 border-b border-border-strong bg-transparent px-0 py-3 text-lg text-foreground",
  "placeholder:text-silver [color-scheme:dark] [&>option]:bg-background",
  "transition-colors duration-300 motion-reduce:transition-none",
  "hover:border-muted focus-visible:border-accent focus-visible:outline-none",
  "aria-invalid:border-accent-bright",
);

export function describedBy(ids: Array<string | undefined>): string | undefined {
  const value = ids.filter(Boolean).join(" ");
  return value || undefined;
}
