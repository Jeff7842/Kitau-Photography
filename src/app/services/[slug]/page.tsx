import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Move } from "@/components/motion/Move";
import { CallToAction } from "@/components/sections/CallToAction";
import { PriceList } from "@/components/sections/Prices";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Stressed } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { eventsAndVideo, outdoor } from "@/content/prices";
import { getService, services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

/** One template, nine pages. Each service is an entry in src/content/services.ts. */
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? pageMetadata(service.name, service.lead, `/services/${service.slug}`) : {};
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const [first, ...rest] = service.gallery;
  const prices =
    service.prices === "outdoor"
      ? outdoor.slice(0, 2)
      : service.prices === "events"
        ? [outdoor[2], ...eventsAndVideo.slice(0, 1)]
        : null;

  return (
    <>
      <section className="on-photo relative flex h-150 max-h-[calc(100svh-4.25rem)] min-h-125 items-end overflow-hidden bg-ink text-on-photo md:h-170 md:max-h-[calc(100svh-5rem)]">
        <Photo
          {...service.hero}
          fill
          eager
          ratio={1440 / 680}
          phoneRatio={390 / 600}
          phoneFocus={
            service.hero.photo === "bride-veil-flying-stone-path" ? [0.24, 0.4] : service.hero.focus
          }
          sizes="(width < 48rem) 200vw, 100vw"
        />
        <div className="absolute inset-x-0 bottom-0 h-[78%] bg-linear-to-b from-transparent via-black/55 via-45% to-black/86 md:h-[62%]" />
        <div className="wrap relative pb-8 md:pb-16">
          <h1 className="type-display enter-rise max-w-[50rem]">
            <Stressed text={service.title} />
          </h1>
          <p className="type-lead enter-rise mt-5 mb-8 max-w-140" style={{ "--i": 1 } as React.CSSProperties}>
            {service.lead}
          </p>
          <div className="enter-rise flex flex-wrap gap-3.5" style={{ "--i": 2 } as React.CSSProperties}>
            <ButtonLink href="/book" icon="arrow">
              Book a date
            </ButtonLink>
            <ButtonLink href="/#quote" look="onPhoto">
              Ask for a quote
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="wrap section-y">
        <h2 className="type-h2 mb-10">{service.kindsTitle}</h2>
        <Move kind="rise" as="ul" className="grid gap-9 md:grid-cols-3 md:gap-6">
          {service.kinds.map((kind) => (
            <li key={kind.name}>
              <Photo
                photo={kind.photo}
                focus={kind.focus}
                ratio={421 / 300}
                sizes="(width < 48rem) 100vw, 33vw"
                alt=""
              />
              <h3 className="type-h3 mt-4.5 mb-1.5">{kind.name}</h3>
              <p className="text-muted">{kind.text}</p>
            </li>
          ))}
        </Move>
      </section>

      <section className="section-y bg-section">
        <div className="wrap grid gap-8 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="type-h2">
              <Stressed text="What your quote will *cover*" />
            </h2>
            <p className="type-lead mt-4.5 mb-7 max-w-125 text-muted">
              {service.quoteFor}, so we price it from your date, place, hours and team size. You see
              each line before you agree.
            </p>
            {prices && (
              <div className="mb-8 max-w-125">
                <h3 className="type-label mb-1">Set prices</h3>
                <PriceList lines={prices} />
              </div>
            )}
            <ButtonLink href="/#quote" look="outline">
              Ask for a quote
            </ButtonLink>
          </div>
          <Move kind="list" as="ul">
            {service.covers.map((item) => (
              <li key={item} className="flex gap-3.5 border-b border-line py-4">
                <Icon name="check" className="mt-1 size-5" />
                {item}
              </li>
            ))}
          </Move>
        </div>
      </section>

      <section className="wrap section-y">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="type-h2">Recent work</h2>
          <TextLink href="/portfolio">See the portfolio</TextLink>
        </div>
        <Move kind="open" className="grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-[520fr_380fr_380fr]">
          <Photo
            {...first}
            ratio={520 / 696}
            sizes="(width < 64rem) 50vw, 520px"
            className="max-lg:aspect-[3/4]! lg:row-span-2 lg:aspect-auto!"
          />
          {rest.map((shot, i) => (
            <Photo
              key={shot.photo}
              {...shot}
              ratio={380 / 340}
              sizes="(width < 64rem) 50vw, 380px"
              className={i === 3 ? "max-lg:hidden" : "max-lg:aspect-[3/4]!"}
            />
          ))}
        </Move>
      </section>

      <CallToAction />
    </>
  );
}
