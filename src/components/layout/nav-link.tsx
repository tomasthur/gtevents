"use client";

import { forwardRef, type ReactNode } from "react";
import Link from "next/link";

import { cx } from "@/lib/cx";

type NavLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  active?: boolean;
  onClick?: () => void;
};

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(function NavLink(
  { href, children, className, active = false, onClick },
  ref,
) {
  const classes = cx(
    "group relative inline-flex py-2 font-display text-[0.78rem] tracking-[0.22em] uppercase transition-colors duration-300 motion-reduce:transition-none",
    active ? "text-foreground" : "text-muted hover:text-foreground",
    className,
  );

  const underline = (
    <span
      aria-hidden="true"
      className={cx(
        "absolute bottom-0 left-0 h-0.5 bg-accent transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        active ? "w-5" : "w-0 group-hover:w-5",
      )}
    />
  );

  if (href.includes("#")) {
    return (
      <a
        ref={ref}
        href={href}
        onClick={onClick}
        aria-current={active ? "page" : undefined}
        className={classes}
      >
        {children}
        {underline}
      </a>
    );
  }

  return (
    <Link
      ref={ref}
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={classes}
    >
      {children}
      {underline}
    </Link>
  );
});
