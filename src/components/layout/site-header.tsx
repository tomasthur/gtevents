"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { NavLink } from "@/components/layout/nav-link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { navigation } from "@/config/navigation";
import { site } from "@/config/site";
import { useActiveNav } from "@/hooks/use-active-nav";
import { cx } from "@/lib/cx";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="relative block h-2.5 w-7">
      <span
        className={cx(
          "absolute top-0 right-0 h-px bg-foreground transition-all duration-300 motion-reduce:transition-none",
          open ? "top-1.25 w-7 rotate-45" : "w-7",
        )}
      />
      <span
        className={cx(
          "absolute right-0 bottom-0 h-px bg-foreground transition-all duration-300 motion-reduce:transition-none",
          open ? "bottom-1.25 w-7 -rotate-45" : "w-4.5",
        )}
      />
    </span>
  );
}

export function SiteHeader() {
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const isActive = useActiveNav();
  const pathname = usePathname();
  const open = menuPath === pathname;

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuPath(null);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setMenuPath(null);

  return (
    <header className="relative z-40">
      <Container className="grid h-20 grid-cols-[auto_1fr] items-center gap-x-8 md:h-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo linked priority />
        </div>

        <nav
          aria-label="Hlavná navigácia"
          className="hidden items-center gap-x-11 lg:col-span-8 lg:flex"
        >
          {navigation.map((item) => (
            <NavLink key={item.href} href={item.href} active={isActive(item.href)}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-11 items-center justify-self-end gap-4 font-display text-[0.72rem] tracking-[0.26em] uppercase lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setMenuPath((current) => (current === pathname ? null : pathname))}
        >
          <span>{open ? "Zavrieť" : "Menu"}</span>
          <MenuIcon open={open} />
        </button>
      </Container>

      <nav
        id={menuId}
        aria-label="Mobilná navigácia"
        hidden={!open}
        className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-background md:top-28 lg:hidden"
      >
        <Container className="flex min-h-full flex-col pt-6 pb-10">
          <ul className="border-t border-border">
            {navigation.map((item, index) => (
              <li key={item.href} className="border-b border-border">
                <NavLink
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  active={isActive(item.href)}
                  onClick={closeMenu}
                  className="flex w-full items-baseline gap-6 py-5 text-[2.4rem] leading-none font-medium tracking-[0.01em]"
                >
                  <span className="font-serif text-sm tracking-normal text-silver normal-case">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-10 font-display text-[0.66rem] tracking-[0.32em] text-muted uppercase">
            {site.signature}
          </p>
        </Container>
      </nav>
    </header>
  );
}
