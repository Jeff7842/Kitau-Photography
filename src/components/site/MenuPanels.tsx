import Link from "next/link";
import { TextLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { mainNav, type MenuItem } from "@/content/navigation";
import type { Shot } from "@/content/services";

function Group({ title, items, twoColumns }: { title: string; items: MenuItem[]; twoColumns?: boolean }) {
  return (
    <div>
      <p className="mb-2 border-b border-line pb-3 font-title text-xl font-bold">{title}</p>
      <ul className={twoColumns ? "grid grid-cols-2 gap-x-8" : undefined}>
        {items.map((item) => (
          <li key={item.name}>
            <Link href={item.href} className="group/item block py-2.5 text-[0.9375rem]">
              <span className="type-label block text-base decoration-gold decoration-2 underline-offset-4 group-hover/item:underline">
                {item.name}
              </span>
              <span className="text-muted">{item.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const groupsOf = (name: string) => mainNav.find((link) => link.name === name)?.groups ?? [];

const portfolioShots: Record<string, Shot> = {
  Weddings: { photo: "bride-ballgown-portrait", focus: [0.5, 0.4] },
  Events: { photo: "wedding-party-dancing", focus: [0.45, 0.6] },
  "Studio portraits": { photo: "man-red-backdrop-studio", focus: [0.5, 0.4] },
  Outdoor: { photo: "groom-maroon-suit", focus: [0.5, 0.4] },
  Films: { photo: "groom-lifting-bride-lavender", focus: [0.5, 0.4] },
};

/** What each menu shows when it opens on a laptop. */
export function menuPanels(): Record<string, React.ReactNode> {
  const [photo, video] = groupsOf("Services");
  const [studio, visit] = groupsOf("Studio");
  const [portfolio] = groupsOf("Portfolio");
  return {
    Services: (
      <div className="grid grid-cols-[1fr_1.55fr_minmax(0,18.75rem)] gap-12">
        <Group {...photo} />
        <Group {...video} twoColumns />
        <div>
          <Photo
            photo="bride-veil-flying-stone-path"
            focus={[0.3, 0.4]}
            ratio={300 / 210}
            sizes="300px"
            alt=""
          />
          <div className="mt-4 flex flex-col items-start gap-3">
            <TextLink href="/services">See all services</TextLink>
            <TextLink href="/pricing">Prices and packages</TextLink>
          </div>
        </div>
      </div>
    ),
    Studio: (
      <div className="grid grid-cols-[1fr_1fr_minmax(0,18.75rem)] gap-12">
        <Group {...studio} />
        <Group {...visit} />
        <div>
          <Photo photo="woman-yellow-gown-studio" focus={[0.45, 0.3]} ratio={300 / 250} sizes="300px" alt="" />
          <div className="mt-3.5">
            <TextLink href="/studio">See the studio</TextLink>
          </div>
        </div>
      </div>
    ),
    Portfolio: (
      <ul className="grid grid-cols-5 gap-12">
        {portfolio.items.map((item) => (
          <li key={item.name}>
            <Link href={item.href} className="group/item block">
              <Photo {...portfolioShots[item.name]} ratio={236 / 300} sizes="236px" alt="" />
              <span className="type-label mt-3.5 block text-base decoration-gold decoration-2 underline-offset-4 group-hover/item:underline">
                {item.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    ),
  };
}
