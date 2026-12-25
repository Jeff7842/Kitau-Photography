import { Move } from "@/components/motion/Move";
import { TextLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { branches } from "@/content/site";
import { directionsLink } from "@/lib/contact";

export function Branches() {
  return (
    <Move kind="open" className="grid gap-7 lg:grid-cols-2">
      {branches.map((branch) => (
        <article key={branch.slug} className="border-[1.5px] border-line bg-card">
          <a
            href={directionsLink(branch.mapSearch)}
            target="_blank"
            rel="noopener"
            className="group/map flex h-55 flex-col items-center justify-center gap-2 bg-soft"
          >
            <Icon
              name="pin"
              className="size-8.5 transition-transform duration-300 group-hover/map:-translate-y-1.5"
            />
            <span className="type-small">Open {branch.town} in Google Maps</span>
          </a>
          <div className="p-7">
            <h3 className="type-h3">{branch.name}</h3>
            <p className="mt-2 mb-4.5 text-muted">{branch.address}</p>
            <div className="flex flex-wrap gap-6">
              <TextLink href={directionsLink(branch.mapSearch)}>Get directions</TextLink>
              <TextLink href={`/studio/${branch.slug}`}>About this studio</TextLink>
            </div>
          </div>
        </article>
      ))}
    </Move>
  );
}
