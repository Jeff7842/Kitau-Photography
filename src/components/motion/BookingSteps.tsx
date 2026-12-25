"use client";

import { useRef, useState } from "react";
import type { bookingSteps } from "@/content/pages";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "./gsap";

/**
 * The six booking steps. The step nearest the middle of the screen is active:
 * solid panel, clear text. The others are blurred (4px laptop, 3px phone) at 50%.
 * With motion turned off there is no blur and no movement; the panel stays.
 */
export function BookingSteps({ steps }: { steps: typeof bookingSteps }) {
  const ref = useRef<HTMLDivElement>(null);
  const tracker = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const left = steps.length - 1 - active;

  /** The reading line: halfway between the tracker and the bottom of the screen. */
  const readingLine = () => {
    const top = tracker.current?.getBoundingClientRect().bottom ?? 0;
    return top + (window.innerHeight - top) / 2;
  };
  const cards = () => gsap.utils.toArray<HTMLElement>("[data-step]", ref.current);
  const middle = (el: HTMLElement) => {
    const box = el.getBoundingClientRect();
    return box.top + box.height / 2;
  };

  useGSAP(
    () => {
      const findActive = () => {
        const line = readingLine();
        const distances = cards().map((card) => Math.abs(middle(card) - line));
        setActive(distances.indexOf(Math.min(...distances)));
      };
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: findActive,
        onRefresh: findActive,
      });
    },
    { scope: ref },
  );

  const goTo = (i: number) => {
    const target = window.scrollY + middle(cards()[i]) - readingLine();
    gsap.to(window, {
      scrollTo: target,
      duration: matchMedia(MOTION_OK).matches ? 0.8 : 0,
      ease: "power2.inOut",
    });
  };

  return (
    <div ref={ref}>
      <nav
        ref={tracker}
        aria-label="Booking steps"
        className="sticky top-17 z-10 border-b border-line bg-page md:top-20"
      >
        <div className="wrap pt-4 pb-2.5 md:pt-5">
          <div className="flex justify-between gap-4">
            <p className="type-label">
              Step {active + 1} of {steps.length}
              <span className="max-md:hidden">: {steps[active].title}</span>
            </p>
            <p className="shrink-0 text-muted">
              {left === 0 ? "Last step" : left === 1 ? "1 step left" : `${left} steps left`}
            </p>
          </div>
          <div className="flex gap-2">
            {steps.map((step, i) => (
              <button
                key={step.title}
                type="button"
                aria-label={`Go to step ${i + 1}: ${step.title}`}
                onClick={() => goTo(i)}
                className="flex h-7 flex-1 items-center"
              >
                <span
                  className={cn(
                    "h-1.5 w-full rounded-full transition-colors duration-300",
                    i <= active ? "bg-gold" : "bg-line",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </nav>

      <ol className="wrap pt-8 pb-12 md:pt-14 md:pb-22">
        {steps.map((step, i) => {
          const on = i === active;
          const dim = cn(
            "transition-[filter,opacity,color] duration-350",
            !on &&
              "motion-safe:opacity-50 motion-safe:blur-[3px] motion-safe:md:blur-[4px]",
          );
          return (
            <li key={step.title} aria-current={on ? "step" : undefined}>
              {i > 0 && (
                <div className="mx-auto my-3.5 h-px w-[58%] bg-control md:my-5" aria-hidden="true" />
              )}
              <div
                data-step
                className={cn(
                  "flex flex-col items-start gap-1 rounded-[1.25rem] px-6 py-7 transition-[background-color,color,scale] duration-350 md:flex-row md:items-center md:gap-14 md:px-16 md:py-11",
                  on && "bg-step text-step-text motion-safe:scale-[1.015]",
                )}
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "shrink-0 font-heading text-[8.25rem] leading-none tracking-[-0.04em] md:w-60 md:text-[clamp(9.4rem,15.5vw,13.75rem)]",
                    dim,
                    on && "text-step-number",
                  )}
                >
                  {i + 1}
                </div>
                <div className={dim}>
                  <h2 className="font-title text-2xl leading-tight font-bold md:text-4xl">
                    {step.title}
                  </h2>
                  <p className="type-lead mt-3 max-w-160">{step.text}</p>
                  <span
                    className={cn(
                      "type-label mt-5 inline-block rounded-full border-[1.5px] px-3.5 py-1.5 text-sm",
                      on ? "border-current" : "border-transparent bg-soft text-text",
                    )}
                  >
                    {step.who}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
