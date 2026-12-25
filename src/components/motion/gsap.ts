import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** One place to switch on GSAP and its add-ons. Always import from this file. */
gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

/** Visitors can ask their phone or laptop for less movement. We always respect it. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollToPlugin, ScrollTrigger, useGSAP };
