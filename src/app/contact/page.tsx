import { Branches } from "@/components/sections/Branches";
import { TitleBand } from "@/components/sections/TitleBand";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { samples, site } from "@/content/site";
import { callLink, whatsappLink } from "@/lib/contact";
import { flags } from "@/lib/flags";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact",
  "Call or WhatsApp Kitau Photography on 0702 228 528, or visit the Ruiru and Thika studios.",
  "/contact",
);

/** First version: phone, WhatsApp and both studios. The message form is built on the contact branch. */
export default function ContactPage() {
  return (
    <>
      <TitleBand
        title="Talk to *us*"
        lead="For a price or a date, the booking form is faster. For anything else, use this page."
        photo="bride-white-house"
        focus={[0.4, 0.5]}
        phoneFocus={[0.56, 0.5]}
        zoom={1.2}
      />
      <section className="wrap grid gap-11 pt-11 pb-16 md:pt-18 md:pb-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-muted">Call or WhatsApp</p>
          <p className="type-label mt-1.5 mb-6.5 text-[2.125rem] leading-tight whitespace-nowrap md:text-[2.75rem]">
            {site.phone}
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={whatsappLink("Hello Kitau, I have a question.")} icon="whatsapp">
              WhatsApp us
            </ButtonLink>
            <ButtonLink href={callLink} look="outline" icon="phone">
              Call
            </ButtonLink>
          </div>
          {flags.showSamples && (
            <div className="mt-10">
              {samples.hours.map((row) => (
                <div key={row.days} className="flex justify-between gap-6 border-b border-line py-4">
                  <span>{row.days}</span>
                  <span className="type-label">{row.time}</span>
                </div>
              ))}
              <p className="type-small mt-3.5 text-muted">
                Sample hours. Kitau will confirm them at launch.
              </p>
            </div>
          )}
        </div>
        <div className="flex flex-col items-start gap-5 border-line lg:border-l lg:pl-20">
          <h2 className="type-h3">Want a price or a date?</h2>
          <p className="text-muted">
            Tell us the event, the date and the place. We check the calendar and send you a quote.
          </p>
          <ButtonLink href="/book" icon="arrow">
            Book a date
          </ButtonLink>
          <div className="mt-2 flex flex-wrap gap-6">
            <TextLink href="/how-booking-works">How booking works</TextLink>
            <TextLink href="/faqs">FAQs</TextLink>
          </div>
        </div>
      </section>
      <section className="section-y bg-section">
        <div className="wrap">
          <h2 className="type-h2 mb-8">Find a studio</h2>
          <Branches />
        </div>
      </section>
    </>
  );
}
