/** Facts about Kitau. Change them here and every page updates. */
export const site = {
  name: "Kitau Photography",
  shortName: "Kitau",
  description:
    "Kitau photographs and films weddings, ruracios, events and studio sessions from two studios, in Ruiru and Thika.",
  /** If this changes, change PHONE in src/lib/contact.ts too. */
  phone: "0702 228 528",
  /** Add the page addresses when Kitau confirms them. Until then the name shows without a link. */
  socials: [
    { name: "TikTok", url: null },
    { name: "Facebook", url: null },
    { name: "Instagram", url: null },
  ] as { name: string; url: string | null }[],
};

export const branches = [
  {
    slug: "ruiru",
    town: "Ruiru",
    name: "Ruiru studio",
    short: ["Nairoview Plaza, ground floor, Room G05", "Kihunguro, opposite Mark Hotel"],
    address:
      "Nairoview Plaza, ground floor, Room G05, Kihunguro. Opposite Mark Hotel, next to the Shell petrol station.",
    street: "Nairoview Plaza, ground floor, Room G05, Kihunguro",
    mapSearch: "Nairoview Plaza, Kihunguro, Ruiru, Kenya",
  },
  {
    slug: "thika",
    town: "Thika",
    name: "Thika studio",
    short: ["Kigio Plaza, 5th floor (lift available)", "Thika town, near KRA"],
    address:
      "Kigio Plaza, 5th floor, Thika town. Same building as Unaitas Bank, near KRA. There is a lift.",
    street: "Kigio Plaza, 5th floor, Thika town",
    mapSearch: "Kigio Plaza, Thika, Kenya",
  },
];

export type Branch = (typeof branches)[number];

/**
 * SAMPLE content from the design. Kitau has not confirmed any of it, so it shows
 * only while `showSamples` is on (see src/lib/flags.ts) and never on the live site.
 */
export const samples = {
  hours: [
    { days: "Monday to Friday", short: "Mon to Fri", time: "9:00 am to 8:00 pm" },
    { days: "Saturday and Sunday", short: "Sat and Sun", time: "10:00 am to 7:00 pm" },
  ],
  story: [
    "Kitau was started by Wilson Gitau, who still leads the photography. The first studio opened to people around Ruiru, and a second one now serves Thika town.",
    "Today the team shoots portraits in the studio during the week, and weddings, ruracios and events out in the field. Makeup, outfits, editing, video and printing are all done by the same team.",
  ],
  team: [
    { name: "Wilson Gitau", role: "Founder and lead photographer", photo: "founder-portrait" },
    { name: "Margaret Gitau", role: "Makeup and design", photo: null },
    { name: "Mary", role: "Studio manager", photo: null },
    { name: "Grace Wambui", role: "Editor and retoucher", photo: null },
  ] as const,
  reviews: {
    wedding: {
      text: "A bride or groom describes the day and how the photos felt when they arrived.",
      from: "Wedding, church or venue",
    },
    ruracio: {
      text: "A family says what the ruracio coverage meant to their parents.",
      from: "Ruracio",
    },
    corporate: {
      text: "A company explains how the team worked during its event.",
      from: "Corporate event",
    },
    studioRuiru: {
      text: "A studio client talks about the makeup, the outfits and the finished portraits.",
      from: "Studio session, Ruiru",
    },
    studioThika: {
      text: "A mother talks about her maternity or baby shoot.",
      from: "Studio session, Thika",
    },
  },
};
