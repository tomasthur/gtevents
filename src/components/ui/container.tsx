import type { ReactNode } from "react";

import { cx } from "@/lib/cx";

const widths = {
  narrow: "max-w-narrow",
  content: "max-w-content",
  wide: "max-w-wide",
} as const;

type ContainerProps = {
  children: ReactNode;
  className?: string;
  width?: keyof typeof widths;
};

export function Container({
  children,
  className,
  width = "content",
}: ContainerProps) {
  return (
    <div className={cx("mx-auto w-full px-gutter", widths[width], className)}>
      {children}
    </div>
  );
}
