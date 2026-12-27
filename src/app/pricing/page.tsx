import Link from "next/link";
import { PackageCards, PriceList, WallMounts } from "@/components/sections/Prices";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeading } from "@/components/ui/Heading";
import {
  eventsAndVideo,
  makeupAndOutfits,
  outdoor,
  perPhoto,
  pricedByQuote,
} from "@/content/prices";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Prices and packages",
  "Studio packages from KSh 3,500, outdoor shoots from KSh 5,000, corporate events, makeup, outfits and wall mounts.",
  "/pricing",
);

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-8 xl:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] xl:gap-20 xl:py-12">
      <h2 className="font-heading text-[1.75rem] leading-tight tracking-[-0.01em] xl:text-4xl">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHeading
        title="Prices and *packages*"
        lead="Prices are in Kenya shillings (KSh). Studio photos are ready in 3 working days, as soft copies."
      />
      <div className="wrap pb-14 md:pb-22">
        <Block title="Studio packages">
          <PackageCards />
        </Block>
        <Block title="Studio, per photo">
          <PriceList lines={perPhoto} />
        </Block>
        <Block title="Outdoor shoots">
          <PriceList lines={outdoor} />
        </Block>
        <Block title="Events and video">
          <PriceList lines={eventsAndVideo} />
        </Block>
        <Block title="Makeup and outfits">
          <PriceList lines={makeupAndOutfits} />
        </Block>
        <Block title="Wall mounts">
          <WallMounts small />
        </Block>
        <Block title="Priced by quote">
          <p className="type-lead mb-5 text-muted">
            These change with the date, place, hours and team size, so we price each one for you.
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {pricedByQuote.map((service) => (
              <li key={service.name}>
                <Link
                  href={service.href}
                  className="flex h-11 items-center rounded-full border-[1.5px] border-control bg-card px-4.5 text-base transition-colors hover:border-text"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <ButtonLink href="/#quote" icon="arrow">
              Ask for a quote
            </ButtonLink>
          </div>
        </Block>
      </div>
      <div className="bg-section py-11">
        <p className="wrap text-muted">
          <strong className="type-label text-text">Good to know.</strong> We do not share raw
          (unedited) images. Please look after your children during the session, because any damage is
          charged.
        </p>
      </div>
    </>
  );
}
