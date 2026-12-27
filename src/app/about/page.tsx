import { Move } from "@/components/motion/Move";
import { Branches } from "@/components/sections/Branches";
import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeading, SampleTag, Stressed } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import type { Shot } from "@/content/services";
import { samples } from "@/content/site";
import { cn } from "@/lib/cn";
import { flags } from "@/lib/flags";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About Kitau",
  "Kitau is a photography and film team with studios in Ruiru and Thika.",
  "/about",
);

/** Five photos hung at different heights. `top` is the gap above each one. */
const strip: (Shot & { top: string })[] = [
  { photo: "groom-maroon-suit", focus: [0.52, 0.4], top: "pt-0" },
  { photo: "couple-white-tuxedo-ballgown", focus: [0.62, 0.4], top: "pt-6 md:pt-15" },
  { photo: "couple-ankara-embrace", focus: [0.6, 0.35], top: "pt-2 md:pt-5" },
  { photo: "woman-yellow-gown-studio", focus: [0.45, 0.4], top: "pt-9 md:pt-22" },
  { photo: "bride-lace-gown-bouquet", focus: [0.6, 0.35], top: "pt-10 max-md:hidden" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeading
        title="The people behind the *camera*"
        lead="Kitau is a photography and film team with studios in Ruiru and Thika."
      />
      <div className="wrap grid grid-cols-4 gap-2 md:grid-cols-5 md:gap-4">
        {strip.map(({ top, ...shot }, i) => (
          <div
            key={shot.photo}
            className={cn("enter-rise", top)}
            style={{ "--i": i } as React.CSSProperties}
          >
            <Photo
              {...shot}
              ratio={250 / 433}
              phoneRatio={82 / 230}
              sizes="(width < 48rem) 50vw, 20vw"
              className="max-md:aspect-[82/230]!"
            />
          </div>
        ))}
      </div>

      {flags.showSamples && (
        <>
          <section className="wrap section-y grid gap-6 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] lg:gap-24">
            <h2 className="type-h2">
              <Stressed text="How we got *here*" />
            </h2>
            <Move kind="rise" className="type-lead space-y-5">
              {samples.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="flex flex-wrap items-center gap-3">
                <SampleTag />
                <span className="type-small text-muted">
                  Please confirm this story and the year Kitau started.
                </span>
              </p>
            </Move>
          </section>
          <section className="section-y bg-section">
            <div className="wrap">
              <div className="mb-8 flex items-center gap-4">
                <h2 className="type-h2">Meet the team</h2>
                <SampleTag />
              </div>
              <Move kind="deal" as="ul" className="grid grid-cols-2 gap-x-2 gap-y-6 lg:grid-cols-4 lg:gap-6">
                {samples.team.map((person) => (
                  <li key={person.name}>
                    {person.photo ? (
                      <Photo
                        photo={person.photo}
                        focus={[0.5, 0.25]}
                        ratio={310 / 380}
                        sizes="(width < 64rem) 50vw, 25vw"
                        alt=""
                      />
                    ) : (
                      <div className="type-small flex aspect-[310/380] items-center justify-center bg-soft">
                        Portrait needed
                      </div>
                    )}
                    <p className="type-label mt-3.5">{person.name}</p>
                    <p className="type-small text-muted">{person.role}</p>
                  </li>
                ))}
              </Move>
            </div>
          </section>
        </>
      )}

      <section className="wrap section-y">
        <h2 className="type-h2 mb-8">Our two studios</h2>
        <Branches />
      </section>
      <CallToAction />
    </>
  );
}
