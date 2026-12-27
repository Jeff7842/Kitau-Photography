"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { mainNav, type NavLink } from "@/content/navigation";
import { cn } from "@/lib/cn";
import { flags } from "@/lib/flags";

/**
 * The bar at the top of every page.
 * - The word (Services) is a normal link. The small arrow opens the menu.
 * - Preline runs the menus: mouse, touch and keyboard, and Escape closes them.
 * - `key={pathname}` builds a fresh header on each page, so an open menu closes
 *   itself when the visitor picks a page.
 */
export function Header({ panels }: { panels: Record<string, React.ReactNode> }) {
  const pathname = usePathname();
  const isOn = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header key={pathname} className="sticky top-0 z-40 bg-page">
      <div className="wrap flex h-17 items-center justify-between md:h-20">
        <Link href="/" aria-label="Kitau Photography, home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="max-lg:hidden">
          <ul className="type-label flex items-center gap-7 text-[0.9375rem]">
            {mainNav.map((link) => (
              <li
                key={link.name}
                className={cn(
                  link.groups &&
                    "hs-dropdown [--strategy:static] [--trigger:hover] motion-reduce:[--trigger:click]",
                )}
              >
                <div
                  className={cn(
                    link.groups && "hs-dropdown-toggle-wrapper",
                    "flex h-20 items-center border-y-3 border-transparent transition-colors hover:border-b-gold",
                    isOn(link.href) && "border-b-gold",
                  )}
                >
                  <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
                    {link.name}
                  </Link>
                  {link.groups && (
                    <button
                      type="button"
                      aria-label={`${link.name} menu`}
                      aria-expanded="false"
                      className="hs-dropdown-toggle -mr-1.5 flex size-7 items-center justify-center rounded-full"
                    >
                      <Icon
                        name="down"
                        className="size-3.5 transition-transform duration-300 in-[.open]:rotate-180"
                      />
                    </button>
                  )}
                </div>
                {link.groups && (
                  <div
                    role="group"
                    aria-label={`${link.name} menu`}
                    className="hs-dropdown-menu absolute inset-x-0 top-full hidden max-h-[calc(100dvh-5rem)] overflow-y-auto border-y border-line bg-page font-body font-normal opacity-0 shadow-[0_24px_40px_-24px_rgb(0_0_0/0.35)] transition-opacity duration-200 hs-dropdown-open:opacity-100"
                  >
                    <div className="wrap py-11">{panels[link.name]}</div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-6 max-lg:hidden">
          {flags.clientLogin && (
            <Link href="/login" className="type-label text-[0.9375rem]">
              Client login
            </Link>
          )}
          <ButtonLink href="/book" small>
            Book a date
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label="Menu"
          aria-expanded="false"
          aria-controls="phone-menu"
          data-hs-collapse="#phone-menu"
          className="hs-collapse-toggle group/menu -mr-2 flex size-11 items-center justify-center lg:hidden"
        >
          <Icon name="menu" className="size-7 group-[.open]/menu:hidden" />
          <Icon name="close" className="hidden size-7 group-[.open]/menu:block" />
        </button>
      </div>

      <PhoneMenu isOn={isOn} />
    </header>
  );
}

function PhoneMenu({ isOn }: { isOn: (href: string) => boolean }) {
  return (
    <div
      id="phone-menu"
      className="hs-collapse absolute inset-x-0 top-full hidden max-h-[calc(100dvh-4.25rem)] overflow-y-auto overscroll-contain bg-page transition-[height] duration-300 lg:hidden"
    >
      <nav aria-label="Phone" className="wrap hs-accordion-group min-h-[calc(100dvh-4.25rem)] pb-8">
        {mainNav.map((link) => (
          <PhoneMenuRow key={link.name} link={link} on={isOn(link.href)} />
        ))}
        <div className="mt-7 flex flex-col gap-3">
          <ButtonLink href="/book" className="w-full">
            Book a date
          </ButtonLink>
          {flags.clientLogin && (
            <ButtonLink href="/login" look="outline" className="w-full">
              Client login
            </ButtonLink>
          )}
        </div>
      </nav>
    </div>
  );
}

function PhoneMenuRow({ link, on }: { link: NavLink; on: boolean }) {
  const name = (
    <Link
      href={link.href}
      className={cn(
        "flex-1 py-3.5 font-heading text-[1.6875rem] leading-tight",
        on && "underline decoration-gold decoration-2 underline-offset-6",
      )}
    >
      {link.name}
    </Link>
  );
  if (!link.groups) return <div className="flex border-b border-line">{name}</div>;

  const id = `phone-${link.name.toLowerCase()}`;
  return (
    <div className="hs-accordion border-b border-line">
      <div className="hs-accordion-heading flex items-center">
        {name}
        <button
          type="button"
          aria-label={`${link.name} pages`}
          aria-expanded="false"
          aria-controls={id}
          className="hs-accordion-toggle -mr-2.5 flex size-11 items-center justify-center"
        >
          <Icon name="plus" className="size-5.5 hs-accordion-active:hidden" />
          <Icon name="minus" className="hidden size-5.5 hs-accordion-active:block" />
        </button>
      </div>
      <div
        id={id}
        className="hs-accordion-content hidden w-full overflow-hidden transition-[height] duration-300"
      >
        <ul className="pb-3.5">
          {link.groups.flatMap((group) =>
            group.items.map((item) => (
              <li key={item.name}>
                <Link href={item.href} className="block py-2">
                  {item.name}
                </Link>
              </li>
            )),
          )}
          {link.name === "Services" && (
            <li>
              <Link href="/pricing" className="block py-2">
                Prices and packages
              </Link>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
