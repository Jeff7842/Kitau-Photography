/** Prices in Kenya shillings, from Kitau's current rate card. Change them here only. */
export type PriceLine = { name: string; note?: string; price: string };

const ksh = (amount: number) => `KSh ${amount.toLocaleString("en-KE")}`;

export const packages = [
  {
    name: "Basic package",
    price: ksh(3500),
    includes: [
      "5 edited photos",
      "1 gown or wrap",
      "1 outfit of your own",
      "Soft glam makeup",
      "Extra edited photos at KSh 300 each",
    ],
    highlight: false,
  },
  {
    name: "Standard package",
    price: ksh(5500),
    includes: [
      "10 edited photos",
      "1 gown or wrap",
      "Up to 2 outfits of your own",
      "Full makeup",
      "Extra edited photos at KSh 300 each",
    ],
    highlight: true,
  },
];

export const perPhoto: PriceLine[] = [
  { name: "5 photos or more", note: "Each photo. A session starts from KSh 1,500", price: ksh(300) },
  { name: "Fewer than 5 photos", note: "Each photo", price: ksh(400) },
];

export const outdoor: PriceLine[] = [
  {
    name: "Outdoor package 1",
    note: "10 edited photos. You pay transport and location costs.",
    price: ksh(5000),
  },
  {
    name: "Outdoor package 2",
    note: "15 edited photos. You pay transport and location costs.",
    price: ksh(6500),
  },
  {
    name: "Small outdoor events",
    note: "Birthdays, baby showers, anniversaries, proposals, ordinations",
    price: ksh(10000),
  },
];

export const eventsAndVideo: PriceLine[] = [
  { name: "Corporate events", price: ksh(10000) },
  {
    name: "Videography",
    note: "The price depends on the event and the length",
    price: `From ${ksh(15000)}`,
  },
];

export const makeupAndOutfits: PriceLine[] = [
  { name: "Soft glam makeup", price: ksh(1000) },
  { name: "Full makeup", price: ksh(1500) },
  { name: "Wraps", note: "Each wrap or colour", price: ksh(400) },
  { name: "Traditional attire", note: "Maasai and brown Kikuyu, each", price: ksh(400) },
  { name: "Adult gown", price: ksh(1000) },
  { name: "Kids gown", price: ksh(500) },
];

/** Paper sizes in millimetres, so each frame can be drawn to scale. */
export const wallMounts = [
  { size: "A4", width: 210, height: 297, price: ksh(1200), photo: "bride-behind-bouquet" },
  { size: "A3", width: 297, height: 420, price: ksh(2200), photo: "groom-maroon-suit" },
  { size: "A2", width: 420, height: 594, price: ksh(3300), photo: "couple-white-tuxedo-ballgown" },
  { size: "A1", width: 594, height: 841, price: ksh(5000), photo: "couple-lace-sleeves-close" },
  { size: "A0", width: 841, height: 1189, price: ksh(10000), photo: "bride-ballgown-portrait" },
] as const;

export const pricedByQuote = [
  { name: "Weddings", href: "/services/weddings" },
  { name: "Ruracio and koito", href: "/services/ruracio" },
  { name: "Large events", href: "/services/events" },
];
