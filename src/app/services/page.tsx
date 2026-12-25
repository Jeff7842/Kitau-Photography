import Link from "next/link";
import { Move } from "@/components/motion/Move";
import { CallToAction } from "@/components/sections/CallToAction";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeading, Stressed } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { photography, videography, type Shot } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Photography and video services",
  "Weddings, ruracios, events, outdoor shoots, event films, music videos, podcasts and drone work from Kitau Photography.",
  "/services",
);

const studioShots: Shot[] = [
  { photo: "woman-yellow-gown-studio", focus: [0.45, 0.4] },
  { photo: "man-suit-blue-studio", focus: [0.45, 0.4] },
  { photo: "man-red-backdrop-studio", focus: [0.5, 0.5] },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeading
        title="Photography, video and the *studio*"
        lead="Choose the kind of work you need. Weddings, ruracios and large events are priced by quote. The rest have set prices."
      />

      <section className="wrap pb-18 md:pb-30">
        <h2 className="type-h2 mb-7">Photography</h2>
        <ul className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {photography.map((service, i) => (
            <li key={service.slug} className="enter-unfold" style={{ "--i": i } as React.CSSProperties}>
              <Link
                href={`/services/${service.slug}`}
                className="on-photo group/tile relative block overflow-hidden text-on-photo"
              >
                <Photo
                  {...(service.card ?? service.hero)}
                  ratio={310 / 600}
                  sizes="(width < 40rem) 100vw, (width < 64rem) 50vw, 25vw"
                  alt=""
                  className="aspect-auto! h-75 transition-transform duration-700 ease-kitau group-hover/tile:scale-105 lg:h-150"
                />
                <span className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 bg-linear-to-b from-transparent to-black/82 px-5.5 pt-22 pb-5">
                  <span>
                    <span className="block font-title text-xl font-bold">{service.name}</span>
                    <span className="type-small">{service.summary}</span>
                  </span>
                  <span className="flex h-9 items-center rounded-full border-[1.5px] border-on-photo px-4 font-title text-[0.8125rem] font-bold transition-colors group-hover/tile:border-gold group-hover/tile:bg-gold group-hover/tile:text-on-gold">
                    View details
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="videography" className="on-ink section-y bg-ink text-on-photo">
        <div className="wrap grid items-center gap-9 lg:grid-cols-[minmax(0,520fr)_minmax(0,720fr)] lg:gap-18">
          <Move kind="window">
            <Photo
              photo="groom-lifting-bride-lavender"
              focus={[0.5, 0.45]}
              ratio={520 / 640}
              sizes="(width < 64rem) 100vw, 520px"
            />
          </Move>
          <div>
            <h2 className="type-h2 mb-5">Videography</h2>
            <Move kind="list" as="ul">
              {videography.map((service) => (
                <li key={service.slug} className="border-b border-ink-line">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group/row flex items-center justify-between gap-5 py-5.5"
                  >
                    <span>
                      <span className="type-h3 block transition-colors group-hover/row:text-gold">
                        {service.name}
                      </span>
                      <span className="mt-1 block text-ink-muted">{service.summary}</span>
                    </span>
                    <Icon
                      name="arrow"
                      className="size-6.5 text-gold transition-transform duration-300 group-hover/row:translate-x-1.5"
                    />
                  </Link>
                </li>
              ))}
            </Move>
          </div>
        </div>
      </section>

      <section className="wrap section-y grid items-center gap-8 lg:grid-cols-2 lg:gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,45rem)] xl:gap-18">
        <Move kind="rise">
          <h2 className="type-h2">
            <Stressed text="Or come to the *studio*" />
          </h2>
          <p className="type-lead mt-4.5 mb-7 max-w-140 text-muted">
            Portraits, families, graduations, birthdays, maternity, babies, headshots, passport photos
            and products. Sessions start from KSh 1,500, with makeup and outfits on site.
          </p>
          <ButtonLink href="/studio" look="outline" icon="arrow">
            See the studio
          </ButtonLink>
        </Move>
        <Move kind="wipe" className="grid grid-cols-3 gap-2 md:gap-4">
          {studioShots.map((shot) => (
            <Photo key={shot.photo} {...shot} ratio={230 / 340} sizes="(width < 64rem) 33vw, 230px" />
          ))}
        </Move>
      </section>

      <CallToAction />
    </>
  );
}
