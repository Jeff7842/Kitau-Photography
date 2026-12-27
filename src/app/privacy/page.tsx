import { PlainPage } from "@/components/sections/PlainPage";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Privacy",
  "What this website does with your details.",
  "/privacy",
);

/** DRAFT. It describes what the site does today. Have it checked before launch, and update it when the booking server arrives. */
export default function PrivacyPage() {
  return (
    <PlainPage
      title="Your *privacy*"
      lead="What this website does with your details, in plain words."
      sections={[
        {
          heading: "The quote form",
          text: [
            "The form does not save your answers on this website. It writes them into a WhatsApp message on your own phone or computer, and you decide whether to send it.",
            "Once you send it, WhatsApp delivers the message to Kitau, and we use it to reply to you and plan your shoot.",
          ],
        },
        {
          heading: "What stays in your browser",
          text: [
            "If you switch between light and dark mode, your browser remembers the choice. We do not use advertising cookies or visitor tracking.",
          ],
        },
        {
          heading: "Links to other sites",
          text: ["WhatsApp and Google Maps have their own privacy rules once you open them."],
        },
        {
          heading: "Photos of you",
          text: [
            `If you are in a photo on this website and want it taken down, call or WhatsApp ${site.phone}.`,
          ],
        },
      ]}
    />
  );
}
