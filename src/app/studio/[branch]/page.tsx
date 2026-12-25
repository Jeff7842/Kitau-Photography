import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CallToAction } from "@/components/sections/CallToAction";
import { PackageCards } from "@/components/sections/Prices";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeading } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { branches, samples, site } from "@/content/site";
import { callLink, directionsLink, whatsappLink } from "@/lib/contact";
import { flags } from "@/lib/flags";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ branch: string }> };

const find = (slug: string) => branches.find((b) => b.slug === slug);

export function generateStaticParams() {
  return branches.map(({ slug }) => ({ branch: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const branch = find((await params).branch);
  return branch
    ? pageMetadata(
        `Photo studio in ${branch.town}`,
        `Kitau Photography studio in ${branch.town}: ${branch.address}`,
        `/studio/${branch.slug}`,
      )
    : {};
}

export default async function BranchPage({ params }: Props) {
  const branch = find((await params).branch);
  if (!branch) notFound();

  return (
    <>
      <PageHeading
        title={`Our studio in *${branch.town}*`}
        lead="Portraits, families, graduations and birthdays, with makeup and outfits on site."
      />
      <section className="wrap grid items-center gap-9 pb-18 md:pb-30 lg:grid-cols-2 lg:gap-20">
        <div className="enter-unfold">
          <Photo
            photo={branch.slug === "ruiru" ? "woman-yellow-gown-studio" : "man-red-backdrop-studio"}
            focus={[0.45, 0.35]}
            ratio={5 / 4}
            eager
            sizes="(width < 64rem) 100vw, 50vw"
          />
        </div>
        <div>
          <h2 className="type-h3">Where to find us</h2>
          <p className="type-lead mt-3 text-muted">{branch.address}</p>
          <h2 className="type-h3 mt-8">Call or WhatsApp</h2>
          <p className="type-lead mt-3 text-muted">
            <a href={callLink}>{site.phone}</a>
          </p>
          {flags.showSamples && (
            <>
              <h2 className="type-h3 mt-8">Opening hours (sample)</h2>
              {samples.hours.map((row) => (
                <p key={row.days} className="type-lead mt-2 text-muted">
                  {row.days}, {row.time}
                </p>
              ))}
            </>
          )}
          <div className="mt-9 flex flex-wrap gap-3.5">
            <ButtonLink href={directionsLink(branch.mapSearch)}>Get directions</ButtonLink>
            <ButtonLink
              href={whatsappLink(`Hello Kitau, I would like to visit the ${branch.town} studio.`)}
              look="outline"
            >
              WhatsApp us
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="section-y bg-section">
        <div className="wrap">
          <h2 className="type-h2 mb-8">Studio packages</h2>
          <PackageCards />
        </div>
      </section>
      <CallToAction
        title="Ready for your *session?*"
        lead="Pick a date and a package. We will confirm the time with you."
        plain
      />
    </>
  );
}
