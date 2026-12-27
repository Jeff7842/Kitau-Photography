import { Move } from "@/components/motion/Move";
import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeading } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { prepareTips } from "@/content/pages";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Prepare for your shoot",
  "What to wear, makeup and hair, outfits you can hire, and tips for families with children.",
  "/resources/prepare",
);

export default function PreparePage() {
  return (
    <>
      <PageHeading
        title="Prepare for your *shoot*"
        lead="Small things that make a big difference in your photos."
      />
      <div className="wrap space-y-12 pt-4 pb-16 md:space-y-18 md:pb-28">
        {prepareTips.map(({ title, text, ...shot }, i) => (
          <Move
            key={title}
            kind={i % 2 ? "window" : "open"}
            className={cn(
              "grid items-center gap-5 lg:gap-18",
              i % 2 === 1
                ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,38.75rem)]"
                : "lg:grid-cols-[minmax(0,38.75rem)_minmax(0,1fr)]",
            )}
          >
            <div data-move className={cn(i % 2 === 1 && "lg:order-2")}>
              <Photo {...shot} ratio={620 / 420} eager={i === 0} sizes="(width < 64rem) 100vw, 620px" alt="" />
            </div>
            <div className={cn(i % 2 === 1 && "lg:order-1")}>
              <h2 className="type-h2">{title}</h2>
              <p className="type-lead mt-3.5 text-muted">{text}</p>
            </div>
          </Move>
        ))}
      </div>
      <CallToAction />
    </>
  );
}
