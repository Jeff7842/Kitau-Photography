import { PlainPage } from "@/components/sections/PlainPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Terms and booking policy",
  "Deposits, holding a date, delivery times, transport costs and raw images.",
  "/terms",
);

/** DRAFT. These are the rules Kitau already told us. Have them checked before launch. */
export default function TermsPage() {
  return (
    <PlainPage
      title="Terms and booking *policy*"
      lead="The rules for booking with Kitau, in plain words."
      sections={[
        {
          heading: "Booking a date",
          text: [
            "A request is not a booking yet. We check the calendar, then send you a quote.",
            "We hold your date for 5 days while you decide. A 50% deposit confirms it. The deposit is not refundable.",
          ],
        },
        {
          heading: "Getting your photos",
          text: [
            "Studio photos are ready in 3 working days, as soft copies. Wedding delivery depends on your package, and your quote gives the date.",
            "We share edited photos only. We do not share raw images.",
          ],
        },
        {
          heading: "Outdoor shoots",
          text: ["You pay transport and location costs. We show them in the quote."],
        },
        {
          heading: "In the studio",
          text: [
            "Please look after your children during the session, because any damage is charged.",
          ],
        },
      ]}
    />
  );
}
