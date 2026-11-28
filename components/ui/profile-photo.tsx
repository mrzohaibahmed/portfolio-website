import Image from "next/image";
import { site } from "@/content/site";

/** Square portrait. Pass `preload` when it is above the fold (e.g. on /about). */
export function ProfilePhoto({ preload = false }: { preload?: boolean }) {
  const { photo } = site.about;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[28px] bg-card">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 640px) 448px, calc(100vw - 40px)"
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
