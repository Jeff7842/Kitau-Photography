import { Icon } from "@/components/ui/Icon";
import { faqs } from "@/content/pages";
import { cn } from "@/lib/cn";
import { flags } from "@/lib/flags";

/** The questions, as a Preline accordion. More than one answer can stay open. */
export function Faqs() {
  const shown = faqs.filter((faq) => faq.confirmed || flags.showSamples);
  return (
    <div className="hs-accordion-group" data-hs-accordion-always-open="">
      {shown.map((faq, i) => {
        const open = i === 0;
        const id = `answer-${i + 1}`;
        return (
          <div key={faq.question} className={cn("hs-accordion border-t border-line", open && "active")}>
            <h2 className="hs-accordion-heading">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={id}
                className="hs-accordion-toggle flex w-full items-center justify-between gap-4 py-6 text-left font-title text-lg leading-snug font-bold md:text-xl"
              >
                {faq.question}
                <Icon name="plus" className="size-6 hs-accordion-active:hidden" />
                <Icon name="minus" className="hidden size-6 hs-accordion-active:block" />
              </button>
            </h2>
            <div
              id={id}
              className={cn(
                "hs-accordion-content w-full overflow-hidden transition-[height] duration-300",
                !open && "hidden",
              )}
            >
              <p className="max-w-170 pb-6 text-muted">{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
