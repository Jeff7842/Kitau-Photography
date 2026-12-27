import { cn } from "@/lib/cn";

/**
 * Icons come from Iconify (the Phosphor set). They are turned into CSS when the
 * site is built, so visitors download only the icons we use, from our own site.
 * Find more at https://icon-sets.iconify.design/ph/ and add the name here.
 */
const icons = {
  arrow: "icon-[ph--arrow-right]",
  check: "icon-[ph--check]",
  close: "icon-[ph--x]",
  down: "icon-[ph--caret-down]",
  image: "icon-[ph--image]",
  menu: "icon-[ph--list]",
  minus: "icon-[ph--minus]",
  moon: "icon-[ph--moon]",
  phone: "icon-[ph--phone]",
  pin: "icon-[ph--map-pin]",
  plus: "icon-[ph--plus]",
  sun: "icon-[ph--sun]",
  whatsapp: "icon-[ph--whatsapp-logo]",
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return <span aria-hidden="true" className={cn(icons[name], "shrink-0", className ?? "size-5")} />;
}
