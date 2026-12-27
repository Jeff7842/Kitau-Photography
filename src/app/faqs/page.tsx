import { CallToAction } from "@/components/sections/CallToAction";
import { Faqs } from "@/components/sections/Faqs";
import { PageHeading } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Questions people ask",
  "Delivery times, raw images, transport, outfits and how to pay for a Kitau shoot.",
  "/faqs",
);

export default function FaqsPage() {
  return (
    <>
      <PageHeading
        title="Questions people *ask*"
        lead={`Cannot find yours? Call or WhatsApp ${site.phone}.`}
      />
      <div className="wrap grid items-start gap-9 pb-16 md:pb-28 lg:grid-cols-[minmax(0,27.5rem)_minmax(0,1fr)] lg:gap-20">
        <div className="enter-unfold">
          <Photo
            photo="two-men-suits-garden"
            focus={[0.5, 0.4]}
            ratio={440 / 560}
            eager
            sizes="(width < 64rem) 100vw, 440px"
            className="max-lg:aspect-[350/260]!"
          />
        </div>
        <Faqs />
      </div>
      <CallToAction />
    </>
  );
}
