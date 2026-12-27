import Link from "next/link";
import { CallToAction } from "@/components/sections/CallToAction";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { portfolioTypes } from "@/content/navigation";
import { photos, type PhotoName } from "@/content/photos";
import { cn } from "@/lib/cn";
import { whatsappLink } from "@/lib/contact";
import { Gallery } from "./Gallery";

const FIRST_BATCH = 20;

/** The portfolio, for all photos or for one type. Each type has its own web address. */
export function PortfolioView({ type }: { type?: string }) {
  const filters = [{ slug: "", name: "All" }, ...portfolioTypes];
  const names = (Object.keys(photos) as PhotoName[]).filter((name) =>
    type ? photos[name].type === type : name !== "founder-portrait",
  );
  const current = portfolioTypes.find((t) => t.slug === type);

  return (
    <>
      <PageHeading
        title={current ? `The portfolio: *${current.name.toLowerCase()}*` : "The *portfolio*"}
        lead="Real clients, photographed by the Kitau team. Choose a type to narrow the photos."
      >
        <nav aria-label="Photo types" className="mt-10">
          <ul className="flex flex-wrap gap-2.5">
            {filters.map((filter) => {
              const on = filter.slug === (type ?? "");
              return (
                <li key={filter.name}>
                  <Link
                    href={filter.slug ? `/portfolio/${filter.slug}` : "/portfolio"}
                    scroll={false}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      "flex h-11 items-center gap-2 rounded-full border-[1.5px] px-4.5 transition-colors",
                      on
                        ? "type-label border-gold bg-gold text-[0.9375rem] text-on-gold"
                        : "border-control bg-card text-base hover:border-text",
                    )}
                  >
                    {on && <Icon name="check" className="size-4" />}
                    {filter.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </PageHeading>

      <div className="wrap pb-16 md:pb-28">
        {names.length ? (
          <Gallery
            key={type ?? "all"}
            firstBatch={FIRST_BATCH}
            photos={names.map((name, i) => ({
              name,
              ratio: photos[name].width / photos[name].height,
              node: (
                <div className="enter-rise h-full" style={{ "--i": i % 4 } as React.CSSProperties}>
                  <div className="relative h-full overflow-hidden">
                    <Photo
                      photo={name}
                      fill
                      sizes="(width < 64rem) 50vw, 25vw"
                      className="transition-transform duration-700 ease-kitau hover:scale-105"
                    />
                  </div>
                </div>
              ),
            }))}
          />
        ) : (
          <div className="flex flex-col items-start gap-6 border-t border-line pt-12">
            <p className="type-lead max-w-140 text-muted">
              Our films are not on the website yet. Ask us on WhatsApp and we will send you one that
              is close to what you have in mind.
            </p>
            <ButtonLink href={whatsappLink("Hello Kitau, please send me a sample of your films.")}>
              Ask for a sample film
            </ButtonLink>
          </div>
        )}
      </div>
      <CallToAction />
    </>
  );
}
