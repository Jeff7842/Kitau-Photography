"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "./gsap";

/**
 * Scroll animations. Wrap a group in <Move kind="..."> and its direct children
 * animate one after the other. To animate deeper items, mark them with data-move.
 *
 * Play once, when the group scrolls into view:
 *   rise   words and cards fade in while moving up
 *   wipe   photos are uncovered from the bottom edge
 *   open   photos open from their middle, like a curtain
 *   deal   cards land one by one from a small tilt
 *   grow   items grow up from the floor, smallest first
 *   list   rows slide in from the side
 *   type   letters come up from behind a line
 *
 * Follow the scroll, forwards and backwards:
 *   drift  a long row of photos slides sideways
 *   depth  each child moves at its own speed (set data-speed, in pixels)
 *   window the photo moves slowly inside its frame
 */
const once: Record<string, gsap.TweenVars> = {
  rise: { y: 48, autoAlpha: 0, duration: 0.9, stagger: 0.1 },
  wipe: { clipPath: "inset(100% 0% 0% 0%)", duration: 1.1, stagger: 0.12, ease: "power4.out" },
  open: { clipPath: "inset(0% 50% 0% 50%)", duration: 1.2, stagger: 0.1, ease: "power3.inOut" },
  deal: { y: 90, rotation: 5, autoAlpha: 0, transformOrigin: "0% 100%", duration: 1, stagger: 0.14 },
  grow: { clipPath: "inset(100% 0% 0% 0%)", y: 40, duration: 0.9, stagger: 0.13 },
  list: { x: 56, autoAlpha: 0, duration: 0.7, stagger: 0.07 },
  type: { yPercent: 110, duration: 0.9, stagger: 0.035, ease: "power4.out" },
};

export type MoveKind = keyof typeof once | "drift" | "depth" | "window";

type Props = React.ComponentProps<"div"> & {
  kind: MoveKind;
  as?: "div" | "ul" | "dl";
};

export function Move({ kind, as: Tag = "div", children, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const group = ref.current;
      if (!group) return;
      const marked = gsap.utils.toArray<HTMLElement>("[data-move]", group);
      const items = marked.length ? marked : (Array.from(group.children) as HTMLElement[]);

      gsap.matchMedia().add(MOTION_OK, () => {
        const follow = { trigger: group, start: "top bottom", end: "bottom top", scrub: 0.6 };

        if (kind === "drift") {
          const row = items[0];
          const hidden = () => Math.max(0, row.scrollWidth - (row.parentElement?.clientWidth ?? 0));
          gsap.fromTo(
            row,
            { x: 0 },
            {
              x: () => -hidden(),
              ease: "none",
              scrollTrigger: {
                ...follow,
                start: "top 60%",
                end: "bottom 40%",
                invalidateOnRefresh: true,
              },
            },
          );
          return;
        }
        if (kind === "depth") {
          for (const item of items) {
            const speed = Number(item.dataset.speed ?? 0);
            gsap.fromTo(item, { y: speed }, { y: -speed, ease: "none", scrollTrigger: follow });
          }
          return;
        }
        if (kind === "window") {
          for (const image of gsap.utils.toArray<HTMLElement>("[data-photo] img", group)) {
            gsap.fromTo(
              image,
              { yPercent: -6, scale: 1.14 },
              { yPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { ...follow, trigger: image.parentElement } },
            );
          }
          return;
        }

        // Already on the first screen: leave it alone, so nothing blinks while loading.
        if (group.getBoundingClientRect().top + window.scrollY < window.innerHeight) return;

        gsap.from(items, {
          ease: "power3.out",
          ...once[kind],
          clearProps: "transform,clipPath,opacity,visibility",
          scrollTrigger: { trigger: group, start: "top 84%", once: true },
        });
      });

      // Fonts can change the height of the page, so measure again when they arrive.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as never} {...(rest as object)}>
      {children}
    </Tag>
  );
}
