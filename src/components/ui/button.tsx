"use client";

import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";

import { cx } from "@/lib/cx";

type ButtonVariant = "primary" | "secondary" | "ghost" | "inquiry" | "outline";

/**
 * Frame + flood: a hairline frame whose fill rises from the bottom on hover
 * (adapted from the Pink Panther tile behaviour, toned down for this system).
 */
const frameClass: Record<ButtonVariant, string> = {
  primary: "border-accent bg-accent text-accent-foreground",
  inquiry: "border-accent bg-accent text-accent-foreground",
  outline: "border-foreground/30 text-foreground hover:border-accent",
  secondary: "border-foreground/30 text-foreground hover:border-accent",
  ghost: "border-transparent px-0! text-foreground",
};

const floodClass: Record<ButtonVariant, string | null> = {
  primary: "bg-foreground",
  inquiry: "bg-foreground",
  outline: "bg-accent",
  secondary: "bg-accent",
  ghost: null,
};

const labelHoverClass: Record<ButtonVariant, string> = {
  primary: "group-hover:text-background",
  inquiry: "group-hover:text-background",
  outline: "group-hover:text-accent-foreground",
  secondary: "group-hover:text-accent-foreground",
  ghost: "group-hover:text-accent",
};

const baseClass = cx(
  "group relative isolate inline-flex min-h-13 items-center justify-center gap-5 overflow-hidden border px-8",
  "font-display text-[0.82rem] font-medium tracking-[0.2em] uppercase",
  "transition-colors duration-500 motion-reduce:transition-none",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
);

function ButtonInner({ variant, children }: { variant: ButtonVariant; children: ReactNode }) {
  const flood = floodClass[variant];

  return (
    <>
      {flood ? (
        <span
          aria-hidden="true"
          className={cx(
            "absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 motion-reduce:transition-none",
            flood,
          )}
        />
      ) : null}
      <span className={cx("transition-colors duration-500", labelHoverClass[variant])}>
        {children}
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 30 10"
        className={cx(
          "h-2.5 w-7.5 shrink-0 fill-none stroke-current transition-[transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 motion-reduce:transition-none",
          labelHoverClass[variant],
        )}
      >
        <path d="M0 5h28M24 1l4 4-4 4" strokeWidth="1.25" />
      </svg>
    </>
  );
}

type ButtonBase = {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = ButtonBase &
  Omit<ComponentProps<"button">, keyof ButtonBase> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBase &
  Omit<ComponentProps<typeof Link>, keyof ButtonBase | "href"> & {
    href: ComponentProps<typeof Link>["href"];
    disabled?: boolean;
  };

function classes(variant: ButtonVariant, className?: string) {
  return cx(baseClass, frameClass[variant], className);
}

function NativeButton({
  variant = "outline",
  className,
  children,
  type = "button",
  ...props
}: ButtonAsButton) {
  return (
    <button type={type} className={classes(variant, className)} {...props}>
      <ButtonInner variant={variant}>{children}</ButtonInner>
    </button>
  );
}

function LinkButton({
  variant = "outline",
  className,
  children,
  href,
  disabled = false,
  onClick,
  ...props
}: ButtonAsLink) {
  return (
    <Link
      href={href}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      className={cx(classes(variant, className), disabled && "pointer-events-none")}
      onClick={(event) => {
        if (disabled) {
          event.preventDefault();
          return;
        }

        onClick?.(event);
      }}
      {...props}
    >
      <ButtonInner variant={variant}>{children}</ButtonInner>
    </Link>
  );
}

export function Button(props: ButtonAsButton | ButtonAsLink) {
  if (typeof props.href === "string" && props.href.includes("#")) {
    const {
      variant = "outline",
      className,
      children,
      href,
      disabled = false,
      onClick,
      "aria-label": ariaLabel,
    } = props;

    return (
      <a
        href={disabled ? undefined : href}
        aria-disabled={disabled || undefined}
        aria-label={ariaLabel}
        tabIndex={disabled ? -1 : undefined}
        className={cx(classes(variant, className), disabled && "pointer-events-none")}
        onClick={(event) => {
          if (disabled) {
            event.preventDefault();
            return;
          }

          onClick?.(event);
        }}
      >
        <ButtonInner variant={variant}>{children}</ButtonInner>
      </a>
    );
  }

  if (props.href !== undefined) {
    return <LinkButton {...props} />;
  }

  return <NativeButton {...props} />;
}
