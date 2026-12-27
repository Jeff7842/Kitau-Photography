import { BookingSteps } from "@/components/motion/BookingSteps";
import { CallToAction } from "@/components/sections/CallToAction";
import { TitleBand } from "@/components/sections/TitleBand";
import { bookingSteps } from "@/content/pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "How booking works",
  "Six steps, from your first message to the finished photos.",
  "/how-booking-works",
);

export default function HowBookingWorksPage() {
  return (
    <>
      <TitleBand
        title="How booking *works*"
        lead="Six steps, from your first message to the finished photos."
        photo="bride-ballgown-wide-lawn"
        focus={[0.5, 0.215]}
        phoneFocus={[0.33, 0.3]}
        zoom={1.2}
      />
      <BookingSteps steps={bookingSteps} />
      <CallToAction title="Ready to *start?*" />
    </>
  );
}
