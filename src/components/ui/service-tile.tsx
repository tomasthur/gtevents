import Image from "next/image";
import Link from "next/link";

type ServiceTileProps = {
  href: string;
  number: string;
  title: string;
  image: { src: string; alt: string };
  sizes?: string;
};

/**
 * Photo tile with a label bar on top. On hover the bar floods with the brand
 * gold and drops slightly, the photo regains colour and eases in.
 */
export function ServiceTile({
  href,
  number,
  title,
  image,
  sizes = "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw",
}: ServiceTileProps) {
  return (
    <Link
      href={href}
      className="group relative isolate block aspect-[4/5] overflow-hidden bg-surface"
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className="-z-20 object-cover brightness-[0.7] grayscale-[0.85] transition-[filter,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:brightness-90 group-hover:grayscale-[0.15] motion-reduce:transition-none"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-black/85 to-transparent transition-transform duration-500 group-hover:translate-y-10 motion-reduce:transition-none"
      />
      <span className="absolute inset-x-0 top-0 bg-background/85 px-6 pt-5 pb-6 transition-[padding,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-accent group-hover:pt-8 motion-reduce:transition-none">
        <span className="block font-display text-[0.68rem] tracking-[0.3em] uppercase">
          <span className="text-accent transition-colors duration-500 group-hover:text-accent-foreground">
            GT
          </span>{" "}
          <span className="text-foreground transition-colors duration-500 group-hover:text-accent-foreground">
            Events
          </span>
        </span>
        <span className="mt-2 block font-display text-[1.85rem] leading-none font-medium text-foreground uppercase transition-colors duration-500 group-hover:text-accent-foreground">
          {title}
        </span>
      </span>
      <span className="absolute inset-x-6 bottom-6 flex items-end justify-between text-soft">
        <span className="font-serif text-sm">No. {number}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 30 10"
          className="h-2.5 w-7.5 fill-none stroke-current transition-transform duration-500 group-hover:translate-x-1.5"
        >
          <path d="M0 5h28M24 1l4 4-4 4" strokeWidth="1.25" />
        </svg>
      </span>
    </Link>
  );
}
