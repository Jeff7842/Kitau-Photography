import { Move } from "@/components/motion/Move";
import { ButtonLink } from "@/components/ui/Button";
import { Stressed } from "@/components/ui/Heading";
import { cn } from "@/lib/cn";
import { whatsappLink } from "@/lib/contact";

/** The last block on most pages: one clear next step. */
export function CallToAction({
  title = "Is your date still *free?*",
  lead = "Tell us the date, the place and your budget. We will confirm if we are available and send a quote.",
  plain,
}: {
  title?: string;
  lead?: string;
  /** White background, for pages where the block above is already tinted. */
  plain?: boolean;
}) {
  return (
    <section className={cn("section-y", !plain && "bg-section")}>
      <Move
        kind="rise"
        className="wrap flex flex-col items-start justify-between gap-9 lg:flex-row lg:items-end"
      >
        <div>
          <h2 className="type-h2">
            <Stressed text={title} />
          </h2>
          <p className="type-lead mt-4.5 max-w-155 text-muted">{lead}</p>
        </div>
        <div className="flex flex-wrap gap-3.5">
          <ButtonLink href="/book" icon="arrow">
            Book a date
          </ButtonLink>
          <ButtonLink href={whatsappLink()} look="outline">
            WhatsApp us
          </ButtonLink>
        </div>
      </Move>
    </section>
  );
}
