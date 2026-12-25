import type { Metadata } from "next";
import { HeroCarousel, type HeroSlide } from "@/components/motion/HeroCarousel";
import { Move } from "@/components/motion/Move";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { Reviews } from "@/components/sections/Reviews";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ButtonLink } from "@/components/ui/Button";
import { CentredHeading, Stressed } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import type { PhotoName } from "@/content/photos";
import type { Shot } from "@/content/services";
import { site } from "@/content/site";
import { flags } from "@/lib/flags";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata("Wedding, portrait and event photography", site.description, "/"),
  title: { absolute: `${site.name} | Weddings, portraits and films in Ruiru and Thika` },
};

type Slide = {
  label: string;
  photo: PhotoName;
  focus: [number, number];
  phoneFocus?: [number, number];
  thumb: [number, number];
  thumbZoom: number;
};

const heroSlides: Slide[] = [
  { label: "Couple at dusk", photo: "couple-evening-garden-fence", focus: [0.47, 0.5], thumb: [0.47, 0.55], thumbZoom: 2.2 },
  { label: "Wedding veil", photo: "bride-veil-flying-stone-path", focus: [0.5, 0.4], phoneFocus: [0.24, 0.4], thumb: [0.25, 0.3], thumbZoom: 2.2 },
  { label: "Wedding dance", photo: "wedding-party-dancing", focus: [0.5, 0.65], thumb: [0.5, 0.55], thumbZoom: 1.8 },
  { label: "Studio portrait", photo: "man-red-blazer-studio", focus: [0.5, 0.27], phoneFocus: [0.42, 0.5], thumb: [0.45, 0.4], thumbZoom: 2.2 },
];

/** Where each photo sits in the collage, as a share of its width and height. */
const collage: (Shot & { box: [left: number, top: number, width: number, height: number] })[] = [
  { photo: "couple-veil-embrace", focus: [0.5, 0.3], box: [0, 0, 48.04, 37.01] },
  { photo: "couple-garden-seated", focus: [0.55, 0.35], box: [49.35, 0, 50.65, 20.04] },
  { photo: "groom-lifting-bride-lavender", focus: [0.5, 0.42], box: [49.35, 21.41, 50.65, 50.01] },
  { photo: "woman-yellow-gown-studio", focus: [0.45, 0.35], box: [0, 38.49, 48.04, 32.93] },
  { photo: "bridesmaids-coral-row", focus: [0.5, 0.36], box: [0, 72.77, 100, 27.23] },
];

export default function HomePage() {
  const slides: HeroSlide[] = heroSlides.map((slide, i) => ({
    label: slide.label,
    photo: (
      <Photo
        photo={slide.photo}
        fill
        eager={i === 0}
        ratio={1440 / 820}
        focus={slide.focus}
        phoneRatio={390 / 720}
        phoneFocus={slide.phoneFocus ?? slide.focus}
        sizes="(width < 48rem) 220vw, 100vw"
      />
    ),
    thumb: (
      <Photo
        photo={slide.photo}
        ratio={1}
        focus={slide.thumb}
        zoom={slide.thumbZoom}
        sizes="160px"
        alt=""
        className="rounded-full"
      />
    ),
  }));

  return (
    <>
      <HeroCarousel slides={slides}>
        <h1 className="type-display enter-rise">
          Weddings, portraits and <em>films</em>
        </h1>
        <p className="type-lead enter-rise mt-5 mb-8 max-w-140" style={{ "--i": 1 } as React.CSSProperties}>
          {site.description}
        </p>
        <div className="enter-rise flex flex-wrap gap-2.5 md:gap-3.5" style={{ "--i": 2 } as React.CSSProperties}>
          <ButtonLink href="/book" icon="arrow">
            Book a date
          </ButtonLink>
          <ButtonLink href="/portfolio" look="onPhoto">
            See the portfolio
          </ButtonLink>
        </div>
      </HeroCarousel>

      {/* About, with a row of photos that slides as you scroll */}
      <section className="overflow-hidden py-18 lg:py-32">
        <div className="mx-auto grid max-w-[90rem] items-center gap-11 lg:grid-cols-[minmax(0,33.75rem)_minmax(0,1fr)] lg:gap-15">
          <Move
            kind="rise"
            className="flex flex-col items-center gap-7 px-5 text-center lg:pr-0 lg:pl-[clamp(1.25rem,4vw,3.6rem)]"
          >
            <h2 className="type-h2">
              <Stressed text="Hello, we are *Kitau*" />
            </h2>
            <p className="type-lead text-muted">
              We are a photography and film team with studios in Ruiru and Thika town. Some people come
              to us for one good portrait. Others ask us to follow a whole wedding, from the morning
              makeup to the last dance.
            </p>
            <p className="type-lead text-muted">
              Studio photos are edited and sent to you as soft copies in 3 working days.
            </p>
            <ButtonLink href="/about" look="outline">
              Read our story
            </ButtonLink>
          </Move>
          <div className="overflow-hidden max-lg:pl-5">
            <Move kind="drift">
              <div className="flex w-max items-center gap-6">
                {(
                  [
                    ["bride-off-shoulder-gown-lodge", [0.42, 0.5], "w-67.5 lg:w-95.25"],
                    ["couple-holding-hands-garden", [0.5, 0.4], "w-52.5 lg:w-70.75"],
                    ["couple-ankara-embrace", [0.5, 0.3], "w-45 lg:w-58.25"],
                  ] as const
                ).map(([photo, focus, width]) => (
                  <div key={photo} className={width}>
                    <Photo photo={photo} focus={[...focus]} ratio={2 / 3} sizes="381px" />
                  </div>
                ))}
              </div>
            </Move>
          </div>
        </div>
      </section>

      <section className="bg-section px-5 py-18 md:px-10 md:py-22">
        <CentredHeading
          title="What can we *photograph* for you?"
          lead="Pick a service to see the packages and photos. If you need more than one, tell us in the booking form."
        />
        <div className="mt-13">
          <ServicesGrid />
        </div>
      </section>

      <section id="quote" className="section-y">
        <div className="wrap">
          <CentredHeading title="Ask for a *quote*" />
          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,588fr)_minmax(0,648fr)] lg:gap-19">
            <Move kind="window" className="relative aspect-[588/900] w-full self-start max-lg:mx-auto max-lg:max-w-140">
              {collage.map(({ photo, focus, box: [left, top, width, height] }) => (
                <div
                  key={photo}
                  className="absolute"
                  style={{
                    left: `${left}%`,
                    top: `${top}%`,
                    width: `${width}%`,
                    height: `${height}%`,
                  }}
                >
                  <Photo
                    photo={photo}
                    focus={focus}
                    fill
                    ratio={(588 * width) / (900 * height)}
                    sizes="(width < 64rem) 60vw, 300px"
                  />
                </div>
              ))}
            </Move>
            <div>
              <div className="mb-7 lg:text-center">
                <h3 className="type-h3">Tell us about your event</h3>
                <p className="type-small mt-2 text-muted">
                  The more exact you are, the more exact our price is.
                </p>
              </div>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      {flags.showSamples && <Reviews />}
    </>
  );
}
