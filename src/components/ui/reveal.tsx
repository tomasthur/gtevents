"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

import { cx } from "@/lib/cx";

type RevealVariant = "rise" | "soft" | "scale" | "fade";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  variant?: RevealVariant;
  /** Stagger delay in milliseconds. */
  delay?: number;
  /** Fraction of element that must be visible (0–1). */
  threshold?: number;
};

/**
 * One-shot scroll entrance. Quiet editorial motion — fade + slight rise/scale.
 * Disabled automatically when the user prefers reduced motion.
 */
export function Reveal({
  as: Tag = "div",
  children,
  className,
  id,
  variant = "rise",
  delay = 0,
  threshold = 0.18,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    // Reduced-motion users stay visible via CSS; no JS toggle needed.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  const style = {
    "--reveal-delay": `${delay}ms`,
  } as CSSProperties;

  return (
    <Tag
      ref={ref}
      id={id}
      className={cx(
        "reveal",
        variant === "rise" && "reveal-rise",
        variant === "soft" && "reveal-soft",
        variant === "scale" && "reveal-scale",
        variant === "fade" && "reveal-fade",
        visible && "reveal-in",
        className,
      )}
      style={style}
    >
      {children}
    </Tag>
  );
}
