import { Move } from "@/components/motion/Move";
import { CentredHeading, SampleTag } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import type { Shot } from "@/content/services";
import { samples } from "@/content/site";

const { reviews } = samples;

function Card({ review }: { review: (typeof reviews)["wedding"] }) {
  return (
    <figure className="flex min-h-75 flex-col justify-between gap-8 rounded-2xl border border-line bg-card p-8 lg:h-100">
      <blockquote>
        <SampleTag />
        <p className="mt-5.5 font-heading text-2xl leading-[1.36]">{review.text}</p>
      </blockquote>
      <figcaption>
        <span className="type-label block">Client name</span>
        <span className="type-small text-muted">{review.from}</span>
      </figcaption>
    </figure>
  );
}

function Picture({ photo, focus }: Shot) {
  return (
    <Photo
      photo={photo}
      focus={focus}
      ratio={380 / 400}
      sizes="(width < 64rem) 100vw, 380px"
      className="rounded-2xl"
    />
  );
}

/**
 * Three columns that move at different speeds. Sample cards only: this section is
 * hidden on the live site until Kitau has real reviews.
 */
export function Reviews() {
  return (
    <section className="overflow-hidden bg-section py-18 lg:pt-22 lg:pb-0">
      <div className="wrap">
        <CentredHeading
          title="What our *clients* say"
          lead="Real reviews go here. The words below only show what each card should cover."
        />
        <Move
          kind="depth"
          className="mx-auto mt-13 flex max-w-[77.5rem] flex-col gap-4 lg:h-[54.875rem] lg:flex-row lg:justify-between lg:gap-5 lg:overflow-hidden"
        >
          <div className="flex flex-col gap-4 lg:w-95 lg:self-start lg:gap-5" data-speed="0">
            <Card review={reviews.wedding} />
            <Picture photo="couple-lace-sleeves-close" focus={[0.5, 0.3]} />
            <div className="max-lg:hidden">
              <Card review={reviews.ruracio} />
            </div>
          </div>
          <div className="flex flex-col gap-5 max-lg:hidden lg:-mt-50 lg:w-95 lg:self-start" data-speed="110">
            <Picture photo="couple-foreheads-ivy" focus={[0.5, 0.35]} />
            <Card review={reviews.corporate} />
            <Picture photo="man-red-blazer-studio" focus={[0.5, 0.3]} />
          </div>
          <div className="flex flex-col gap-4 lg:-mt-94 lg:w-95 lg:self-start lg:gap-5" data-speed="-90">
            <div className="max-lg:hidden">
              <Picture photo="groom-navy-suit-portrait" focus={[0.5, 0.3]} />
            </div>
            <Card review={reviews.studioRuiru} />
            <div className="contents max-lg:hidden">
              <Picture photo="bride-behind-bouquet" focus={[0.5, 0.4]} />
              <Card review={reviews.studioThika} />
            </div>
          </div>
        </Move>
      </div>
    </section>
  );
}
