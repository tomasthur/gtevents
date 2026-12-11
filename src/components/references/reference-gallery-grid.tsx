import { ReferenceMedia } from "@/components/references/reference-media";
import type { ReferenceImage } from "@/data/references";

type ReferenceGalleryGridProps = {
  images: readonly ReferenceImage[];
  caption?: string;
};

function cellClass(size: ReferenceImage["size"], index: number) {
  switch (size) {
    case "feature":
      return "md:col-span-2 lg:col-span-8";
    case "wide":
      return "md:col-span-2 lg:col-span-8";
    case "tall":
      return "lg:col-span-4";
    default:
      return index % 3 === 0 ? "lg:col-span-8" : "lg:col-span-4";
  }
}

function aspectClass(size: ReferenceImage["size"]) {
  switch (size) {
    case "tall":
      return "aspect-[3/4]";
    case "wide":
    case "feature":
      return "aspect-[16/10]";
    default:
      return "aspect-[4/3]";
  }
}

export function ReferenceGalleryGrid({ images, caption }: ReferenceGalleryGridProps) {
  if (images.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
      {images.map((image, index) => (
        <ReferenceMedia
          key={`${image.src}-${index}`}
          src={image.src}
          alt={image.alt}
          sizes={
            image.size === "tall"
              ? "(min-width: 1024px) 33vw, 100vw"
              : "(min-width: 1024px) 66vw, 100vw"
          }
          className={cellClass(image.size, index)}
          mediaClassName={aspectClass(image.size)}
          caption={index === 0 ? caption : undefined}
        />
      ))}
    </div>
  );
}
