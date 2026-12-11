import { cx } from "@/lib/cx";

/** G and T redrawn as clean vectors from the official mark. */
const glyphs = {
  g: {
    viewBox: "0 0 900 595",
    /** Full letter height — no bottom crop. */
    visibleRatio: "aspect-[900/595]",
    d: "M362 0H900L757 128H345C245 128 165 190 162 299C160 405 235 470 330 470H625L668 347H318L455 222H880L740 595H330C150 595 5 480 2 297C0 135 170 0 362 0Z",
  },
  t: {
    viewBox: "0 0 900 744",
    visibleRatio: "aspect-[900/520]",
    d: "M178 0H900L748 160H463L281 744H68L250 160H0Z",
  },
} as const;

export type GlyphLetter = keyof typeof glyphs;

type BrandGlyphProps = {
  letter: GlyphLetter;
  className?: string;
};

/** Bare letter outline, for decorative use where the gradient overlay is not wanted. */
export function GlyphShape({ letter, className }: { letter: GlyphLetter; className?: string }) {
  const glyph = glyphs[letter];

  return (
    <svg aria-hidden="true" viewBox={glyph.viewBox} className={cx("block h-auto", className)}>
      <path d={glyph.d} fill="currentColor" />
    </svg>
  );
}

/**
 * Oversized brand letter with a silver fade, cropped by its container so it
 * bleeds off the bottom edge.
 */
export function BrandGlyph({ letter, className }: BrandGlyphProps) {
  const glyph = glyphs[letter];
  const gradientId = `glyph-fade-${letter}`;

  return (
    <div aria-hidden="true" className={className}>
      <div className={cx("overflow-hidden", glyph.visibleRatio)}>
        <svg viewBox={glyph.viewBox} className="block h-auto w-full">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.32" stopColor="#f2f2f2" />
              <stop offset="0.72" stopColor="#9a9ea3" />
              <stop offset="1" stopColor="#5f6368" />
            </linearGradient>
          </defs>
          <path d={glyph.d} fill={`url(#${gradientId})`} />
        </svg>
      </div>
    </div>
  );
}
