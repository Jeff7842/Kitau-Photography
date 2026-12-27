import { QuoteForm } from "@/components/sections/QuoteForm";
import { PageHeading } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Book a date",
  "Tell Kitau the date, the place and your budget, and get a quote on WhatsApp.",
  "/book",
);

/** First version: the short form. The four-step booking form is built on the contact branch. */
export default function BookPage() {
  return (
    <>
      <PageHeading
        title="Book a *date*"
        lead="You pay nothing now. We check the date first, then send you a quote."
      />
      <div className="wrap grid items-start gap-11 pb-16 md:pb-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-16">
        <QuoteForm />
        <aside className="on-ink bg-ink text-on-photo">
          <Photo
            photo="bride-veil-flying-stone-path"
            focus={[0.3, 0.4]}
            ratio={400 / 230}
            sizes="(width < 64rem) 100vw, 400px"
            alt=""
          />
          <div className="p-7">
            <h2 className="type-h3">What happens next</h2>
            <ol className="mt-3.5">
              {[
                "We check the calendar for that day.",
                "You get a quote with the package, the extras and the total.",
                "You pay the 50% deposit to confirm. We hold the date for 5 days. The deposit is not refundable.",
              ].map((step, i) => (
                <li key={step} className="flex gap-4 border-b border-ink-line py-3.5 last:border-0">
                  <span aria-hidden="true" className="font-heading text-3xl leading-none text-gold">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </>
  );
}
