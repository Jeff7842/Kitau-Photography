import { photography, videography } from "./services";

export type MenuItem = { name: string; note?: string; href: string };
export type NavLink = {
  name: string;
  href: string;
  groups?: { title: string; items: MenuItem[] }[];
};

const toItem = (s: (typeof photography)[number]): MenuItem => ({
  name: s.name,
  note: s.menu,
  href: `/services/${s.slug}`,
});

export const portfolioTypes = [
  { slug: "weddings", name: "Weddings" },
  { slug: "events", name: "Events" },
  { slug: "studio", name: "Studio portraits" },
  { slug: "outdoor", name: "Outdoor" },
  { slug: "films", name: "Films" },
] as const;

/**
 * The menu. "Resources" (free stuff, merchandise, courses) is on hold until Jeff
 * opens it, so it is not here.
 */
export const mainNav: NavLink[] = [
  { name: "About", href: "/about" },
  {
    name: "Services",
    href: "/services",
    groups: [
      { title: "Photography", items: photography.map(toItem) },
      { title: "Videography", items: videography.map(toItem) },
    ],
  },
  {
    name: "Studio",
    href: "/studio",
    groups: [
      {
        title: "In the studio",
        items: [
          {
            name: "Studio sessions",
            note: "Portrait, family, graduation, maternity",
            href: "/studio#sessions",
          },
          {
            name: "Makeup and outfits",
            note: "Soft glam, wraps, gowns, traditional attire",
            href: "/studio#styling",
          },
          { name: "Wall mounts", note: "Prints from A4 to A0", href: "/studio#mounts" },
        ],
      },
      {
        title: "Visit us",
        items: [
          {
            name: "Ruiru branch",
            note: "Nairoview Plaza, Room G05, Kihunguro",
            href: "/studio/ruiru",
          },
          {
            name: "Thika branch",
            note: "Kigio Plaza, 5th floor, Thika town",
            href: "/studio/thika",
          },
        ],
      },
    ],
  },
  {
    name: "Portfolio",
    href: "/portfolio",
    groups: [
      {
        title: "Portfolio",
        items: portfolioTypes.map((t) => ({ name: t.name, href: `/portfolio/${t.slug}` })),
      },
    ],
  },
  { name: "Contact", href: "/contact" },
];

export const footerNav: MenuItem[] = [
  { name: "Services", href: "/services" },
  { name: "Studio", href: "/studio" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Prices and packages", href: "/pricing" },
  { name: "How booking works", href: "/how-booking-works" },
  { name: "Prepare for your shoot", href: "/resources/prepare" },
  { name: "FAQs", href: "/faqs" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];
