"use client";

import { usePathname } from "next/navigation";

import { homeHref, sectionIdFromHref } from "@/config/navigation";
import { useActiveSection } from "@/hooks/use-active-section";

export function useActiveNav() {
  const pathname = usePathname();
  const activeSection = useActiveSection();

  return (href: string) => {
    if (href === homeHref) {
      return pathname === "/";
    }

    if (!href.includes("#")) {
      return pathname === href || pathname.startsWith(`${href}/`);
    }

    if (pathname !== "/") {
      return false;
    }

    return sectionIdFromHref(href) === activeSection;
  };
}
