import Link from "next/link";
import { Move } from "@/components/motion/Move";
import { Photo } from "@/components/ui/Photo";
import type { Shot } from "@/content/services";
import { cn } from "@/lib/cn";

/** `ratio` is the shape of the tile on a laptop, so the crop keeps the faces in view. */
const tiles: (Shot & { name: string; href: string; ratio: number })[] = [
  { name: "Weddings", href: "/services/weddings", photo: "couple-garden-wedding-tree", focus: [0.5, 0.3], ratio: 1.19 },
  { name: "Studio sessions", href: "/studio", photo: "woman-yellow-gown-studio", focus: [0.45, 0.3], ratio: 1.51 },
  { name: "Events", href: "/services/events", photo: "wedding-party-dancing", focus: [0.5, 0.6], ratio: 1.17 },
  { name: "Outdoor shoots", href: "/services/outdoor", photo: "couple-tea-field-smiling", focus: [0.5, 0.3], ratio: 0.93 },
  { name: "Ruracio and koito", href: "/services/ruracio", photo: "couple-ankara-leaning", focus: [0.5, 0.32], ratio: 0.96 },
  { name: "Videography", href: "/services#videography", photo: "couple-evening-garden-kiss", focus: [0.45, 0.35], ratio: 0.96 },
  { name: "Makeup and outfits", href: "/studio#styling", photo: "bride-lace-gown-bouquet", focus: [0.6, 0.32], ratio: 0.93 },
];

function Tile({ tile, line, first }: { tile: (typeof tiles)[number]; line: boolean; first: boolean }) {
  return (
    <div className={cn("md:p-3.5", line && "md:border-r md:border-control", first && "max-md:col-span-2")}>
      <Link href={tile.href} className="on-photo group/tile relative block overflow-hidden" data-move>
        <Photo
          photo={tile.photo}
          focus={tile.focus}
          ratio={tile.ratio}
          phoneRatio={first ? 350 / 260 : 171 / 230}
          phoneFocus={tile.focus}
          sizes="(width < 48rem) 50vw, 36vw"
          alt=""
          className={cn(
            "aspect-auto! transition-transform duration-700 ease-kitau group-hover/tile:scale-105 md:h-82.5",
            first ? "h-65" : "h-57.5",
          )}
        />
        <span className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-between gap-2.5 bg-linear-to-b from-transparent to-black/82 px-3 pt-17 pb-3 text-on-photo md:px-5.5 lg:flex-row lg:items-center md:pt-22 md:pb-5">
          <span className="font-title text-base leading-tight font-bold md:text-xl">{tile.name}</span>
          <span className="flex h-8 shrink-0 items-center rounded-full border-[1.5px] border-on-photo px-3 font-title text-[0.8125rem] font-bold transition-colors group-hover/tile:border-gold group-hover/tile:bg-gold group-hover/tile:text-on-gold group-focus-visible/tile:border-gold group-focus-visible/tile:bg-gold group-focus-visible/tile:text-on-gold md:h-9 md:px-4">
            View details
          </span>
        </span>
      </Link>
    </div>
  );
}

/** Seven services: three on the first row, four on the second, with thin lines between. */
export function ServicesGrid() {
  return (
    <Move kind="wipe" className="mx-auto max-w-[85rem] max-md:grid max-md:grid-cols-2 max-md:gap-2">
      <div className="max-md:contents md:grid md:grid-cols-[420fr_526fr_414fr] md:border-b md:border-control">
        {tiles.slice(0, 3).map((tile, i) => (
          <Tile key={tile.name} tile={tile} line={i < 2} first={i === 0} />
        ))}
      </div>
      <div className="max-md:contents md:grid md:grid-cols-2 xl:grid-cols-[335fr_345fr_345fr_335fr]">
        {tiles.slice(3).map((tile, i) => (
          <Tile key={tile.name} tile={tile} line={i < 3} first={false} />
        ))}
      </div>
    </Move>
  );
}
