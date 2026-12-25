"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, useGSAP } from "./gsap";

export type HeroSlide = { label: string; photo: React.ReactNode; thumb: React.ReactNode };

const SECONDS_PER_SLIDE = 6;

/** The big photo at the top of the home page. Photos fade into each other and slowly zoom. */
export function HeroCarousel({
  slides,
  children,
}: {
  slides: HeroSlide[];
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  // The first photo loads alone, so the page opens fast. The others follow.
  const [loadRest, setLoadRest] = useState(false);

  useEffect(() => {
    const start = () => setLoadRest(true);
    if (document.readyState === "complete") {
      const timer = setTimeout(start, 300);
      return () => clearTimeout(timer);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    if (!playing || !loadRest || !matchMedia(MOTION_OK).matches) return;
    const timer = setTimeout(
      () => setActive((now) => (now + 1) % slides.length),
      SECONDS_PER_SLIDE * 1000,
    );
    return () => clearTimeout(timer);
  }, [active, playing, loadRest, slides.length]);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          `[data-slide="${active}"]`,
          { scale: 1 },
          { scale: 1.08, duration: SECONDS_PER_SLIDE + 1.5, ease: "none" },
        );
      });
    },
    { scope: ref, dependencies: [active] },
  );

  // The photo falls behind a little while you scroll away.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.to("[data-slides]", {
          yPercent: 14,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="on-photo relative h-[45rem] max-h-[calc(100svh-4.25rem)] min-h-[34rem] overflow-hidden bg-ink text-on-photo md:h-[55.625rem] md:max-h-[calc(100svh-5rem)]"
    >
      <div data-slides className="absolute inset-0">
        {slides.map((slide, i) =>
          i === 0 || loadRest ? (
            <div
              key={slide.label}
              data-slide={i}
              aria-hidden={i !== active}
              className={cn(
                "absolute inset-0 transition-opacity duration-1200 ease-in-out",
                i === active ? "opacity-100" : "opacity-0",
              )}
            >
              {slide.photo}
            </div>
          ) : null,
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[72%] bg-linear-to-b from-transparent via-black/55 via-45% to-black/80 md:h-[62%] md:via-black/39 md:via-50% md:to-black/78" />
      <div className="wrap absolute inset-x-0 bottom-8 flex flex-col items-start gap-7 md:bottom-16 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[50rem]">{children}</div>
        <div className="flex gap-3.5" role="group" aria-label="Choose a photo">
          {slides.map((slide, i) => (
            <button
              key={slide.label}
              type="button"
              aria-label={slide.label}
              aria-pressed={i === active}
              onClick={() => {
                setLoadRest(true);
                setPlaying(false); // the visitor is choosing now, so stop changing by itself
                setActive(i);
              }}
              className={cn(
                "size-13 rounded-full transition-[border-color,padding] duration-300 md:size-16",
                i === active
                  ? "border-4 border-gold p-[3px]"
                  : "border-2 border-on-photo p-1 hover:border-gold",
              )}
            >
              {slide.thumb}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
