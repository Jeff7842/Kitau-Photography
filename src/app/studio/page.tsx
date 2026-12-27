import { Move } from "@/components/motion/Move";
import { Branches } from "@/components/sections/Branches";
import { CallToAction } from "@/components/sections/CallToAction";
import { PackageCards, PriceList, WallMounts } from "@/components/sections/Prices";
import { PageHeading, Stressed } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { makeupAndOutfits, perPhoto } from "@/content/prices";
import type { Shot } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Studio sessions in Ruiru and Thika",
  "Portrait, family, graduation, birthday and maternity sessions, with makeup, gowns and traditional attire on site. From KSh 1,500.",
  "/studio",
);

const strip: Shot[] = [
  { photo: "woman-yellow-gown-studio", focus: [0.45, 0.45] },
  { photo: "man-black-tuxedo-portrait", focus: [0.57, 0.4] },
  { photo: "man-red-backdrop-studio", focus: [0.5, 0.5] },
  { photo: "man-green-backdrop-studio", focus: [0.55, 0.5] },
  { photo: "man-red-blazer-studio", focus: [0.45, 0.5] },
];

const sessionTypes = [
  "Portraits",
  "Family",
  "Kids and babies",
  "Graduation",
  "Birthday",
  "Maternity",
  "Couples and engagement",
  "Corporate headshots",
  "Product photos",
  "Passport and ID",
  "Traditional and cultural",
  "Fashion and models",
];

export default function StudioPage() {
  return (
    <>
      <PageHeading
        title="Come in, dress up, sit for a *portrait*"
        lead="Two studios, in Ruiru and Thika, with makeup, gowns and traditional attire on site."
      />
      <div className="grid grid-cols-5">
        {strip.map((shot, i) => (
          <div key={shot.photo} className="enter-unfold" style={{ "--i": i } as React.CSSProperties}>
            <Photo
              {...shot}
              ratio={288 / 560}
              phoneRatio={78 / 260}
              sizes="(width < 48rem) 60vw, 20vw"
              className="aspect-auto! h-65 md:h-[38.9vw] md:max-h-180"
            />
          </div>
        ))}
      </div>

      <section id="sessions" className="wrap section-y">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] xl:gap-20">
          <div>
            <h2 className="type-h2">Studio sessions</h2>
            <p className="mt-4 mb-6 text-muted">
              Pay per photo, or choose a package that includes makeup and an outfit.
            </p>
            <PriceList lines={perPhoto} />
          </div>
          <PackageCards />
        </div>
        <Move kind="rise" as="ul" className="mt-12 flex flex-wrap gap-2.5">
          {sessionTypes.map((type) => (
            <li
              key={type}
              className="flex h-11 items-center rounded-full border-[1.5px] border-control bg-card px-4.5 text-base"
            >
              {type}
            </li>
          ))}
        </Move>
      </section>

      <section id="styling" className="section-y bg-section">
        <div className="wrap grid items-center gap-9 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)] lg:gap-20">
          <Move kind="window">
            <Photo
              photo="bride-lace-gown-bouquet"
              focus={[0.6, 0.32]}
              ratio={480 / 600}
              sizes="(width < 64rem) 100vw, 480px"
            />
          </Move>
          <div>
            <h2 className="type-h2 mb-5">
              <Stressed text="Makeup and *outfits*" />
            </h2>
            <PriceList lines={makeupAndOutfits} />
          </div>
        </div>
      </section>

      <section id="mounts" className="wrap section-y">
        <h2 className="type-h2">
          <Stressed text="Wall mounts, drawn to *scale*" />
        </h2>
        <p className="mt-3.5 mb-10 max-w-150 text-muted">
          Each frame is drawn to scale, so you can compare how big the prints are.
          <span className="md:hidden"> Prices are in KSh.</span>
        </p>
        <WallMounts />
      </section>

      <section className="section-y bg-section">
        <div className="wrap">
          <h2 className="type-h2 mb-8">Visit us</h2>
          <Branches />
        </div>
      </section>

      <CallToAction
        title="Ready for your *session?*"
        lead="Pick a studio, a date and a package. We will confirm the time with you."
        plain
      />
    </>
  );
}
