import { Move } from "@/components/motion/Move";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { packages, wallMounts, type PriceLine } from "@/content/prices";
import { cn } from "@/lib/cn";

export function PriceList({ lines }: { lines: PriceLine[] }) {
  return (
    <Move kind="list" as="dl">
      {lines.map((line) => (
        <div
          key={line.name}
          className="flex items-baseline justify-between gap-6 border-b border-line py-4"
        >
          <dt>
            {line.name}
            {line.note && <span className="type-small block text-muted">{line.note}</span>}
          </dt>
          <dd className="type-label text-[1.0625rem] whitespace-nowrap tabular-nums">{line.price}</dd>
        </div>
      ))}
    </Move>
  );
}

export function PackageCards({ className }: { className?: string }) {
  return (
    <Move kind="deal" className={cn("grid gap-5 md:grid-cols-2", className)}>
      {packages.map((pack) => (
        <div
          key={pack.name}
          className={cn(
            "rounded-[0.875rem] bg-card p-6 sm:p-8",
            pack.highlight ? "border-3 border-gold" : "border-[1.5px] border-line",
          )}
        >
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h3 className="type-h3">{pack.name}</h3>
            <p className="type-label text-[1.375rem] whitespace-nowrap lg:text-[1.625rem]">
              {pack.price}
            </p>
          </div>
          <ul>
            {pack.includes.map((item) => (
              <li key={item} className="flex gap-3 py-1.5">
                <Icon name="check" className="mt-1 size-5" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Move>
  );
}

/** Frames drawn to scale: every width is a share of the biggest one, A0. */
export function WallMounts({ small }: { small?: boolean }) {
  const biggest = wallMounts[wallMounts.length - 1].width;
  return (
    <Move
      kind="grow"
      as="ul"
      className={cn(
        "grid grid-cols-[repeat(5,auto)] items-end justify-between gap-1.5 md:gap-6",
        small
          ? "[--a0:min(25vw,15.75rem)] xl:[--a0:min(17vw,15.75rem)]"
          : "[--a0:min(23vw,19rem)]",
      )}
    >
      {wallMounts.map((mount) => (
        <li key={mount.size}>
          <div
            className="border-3 border-text md:border-5"
            style={{ width: `max(2.5rem, calc(var(--a0) * ${(mount.width / biggest).toFixed(4)}))` }}
          >
            <Photo
              photo={mount.photo}
              ratio={mount.width / mount.height}
              focus={[0.5, 0.35]}
              sizes="(width < 48rem) 25vw, 19rem"
              alt=""
            />
          </div>
          <p className="type-label mt-3">{mount.size}</p>
          <p className="text-sm tabular-nums md:text-[1.0625rem]">
            <span className="max-md:sr-only">KSh </span>
            {mount.price.replace("KSh ", "")}
          </p>
        </li>
      ))}
    </Move>
  );
}
