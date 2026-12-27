import { PageHeading } from "@/components/ui/Heading";

/** Simple text pages: privacy and terms. */
export function PlainPage({
  title,
  lead,
  sections,
}: {
  title: string;
  lead: string;
  sections: { heading: string; text: string[] }[];
}) {
  return (
    <>
      <PageHeading title={title} lead={lead} />
      <div className="wrap pb-16 md:pb-28">
        {sections.map((section) => (
          <section
            key={section.heading}
            className="grid gap-3 border-t border-line py-8 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:gap-20"
          >
            <h2 className="type-h3">{section.heading}</h2>
            <div className="max-w-170 space-y-3">
              {section.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
