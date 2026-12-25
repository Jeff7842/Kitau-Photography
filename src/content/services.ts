import type { PhotoName } from "./photos";

/** A photo plus the point to keep in view when it is cropped (0 = left/top, 1 = right/bottom). */
export type Shot = { photo: PhotoName; focus?: [number, number]; zoom?: number };

export type Service = {
  slug: string;
  group: "photography" | "videography";
  name: string;
  /** Short line for the menu. */
  menu: string;
  /** Short line for the Services page. */
  summary: string;
  /** Words between * are underlined. */
  title: string;
  lead: string;
  hero: Shot;
  kindsTitle: string;
  kinds: (Shot & { name: string; text: string })[];
  quoteFor: string;
  /** Set prices for this service, if it has any. */
  prices?: "outdoor" | "events";
  covers: string[];
  gallery: [Shot, Shot, Shot, Shot, Shot];
  card?: Shot;
};

const transport = "Transport and location costs, shown separately";

export const services: Service[] = [
  {
    slug: "weddings",
    group: "photography",
    name: "Weddings",
    menu: "Church, garden and civil",
    summary: "Church, garden and civil",
    title: "Your *wedding,* start to finish",
    lead: "From the morning makeup to the last dance, in photos, on film, or both.",
    hero: { photo: "bride-veil-flying-stone-path", focus: [0.5, 0.4] },
    kindsTitle: "Three kinds of wedding",
    kinds: [
      {
        name: "Church weddings",
        text: "The vows, the procession, the families and the reception after.",
        photo: "bridesmaids-green-row",
      },
      {
        name: "Garden weddings",
        text: "Natural light, wide lawns and the long veil.",
        photo: "bride-ballgown-side-lawn",
      },
      {
        name: "Civil weddings",
        text: "A short ceremony, then portraits close by.",
        photo: "couple-ivy-poolside",
        focus: [0.5, 0.3],
      },
    ],
    quoteFor: "Every wedding is different",
    covers: [
      "Hours of coverage and the start time",
      "How many photographers and video people come",
      "Edited photos, sent as soft copies",
      "A wedding film, if you want one",
      "Drone, livestream, printed photos and wall mounts",
      transport,
    ],
    gallery: [
      { photo: "couple-pool-garden" },
      { photo: "wedding-party-lodge" },
      { photo: "bride-and-bridesmaids-coral", focus: [0.5, 0.4] },
      { photo: "bride-ballgown-portrait", focus: [0.5, 0.35] },
      { photo: "couple-veil-embrace", focus: [0.5, 0.35] },
    ],
    card: { photo: "bride-veil-flying-stone-path", focus: [0.27, 0.45] },
  },
  {
    slug: "ruracio",
    group: "photography",
    name: "Ruracio and koito",
    menu: "Photos, or photos and film",
    summary: "Photos, or photos and film",
    title: "Your *ruracio,* with both families",
    lead: "The arrival, the talks, the gifts and the food, in photos, on film, or both.",
    hero: { photo: "couple-ankara-leaning", focus: [0.5, 0.3] },
    kindsTitle: "What we cover",
    kinds: [
      {
        name: "Ruracio",
        text: "The visit from start to finish, with portraits of both families.",
        photo: "couple-ankara-embrace",
        focus: [0.5, 0.35],
      },
      {
        name: "Koito",
        text: "The ceremony, the guests and the celebration after.",
        photo: "wedding-party-dancing",
        focus: [0.5, 0.6],
      },
      {
        name: "Couple portraits",
        text: "Time for the two of you, before or after the ceremony.",
        photo: "couple-tea-field-smiling",
        focus: [0.5, 0.3],
      },
    ],
    quoteFor: "Every ceremony is different",
    covers: [
      "Hours of coverage and the start time",
      "Photos only, or photos and film",
      "How many people come from our team",
      "Edited photos, sent as soft copies",
      "Drone, printed photos and wall mounts",
      transport,
    ],
    gallery: [
      { photo: "couple-ankara-embrace", focus: [0.5, 0.35] },
      { photo: "couple-tea-field-gaze", focus: [0.5, 0.35] },
      { photo: "couple-ankara-leaning", focus: [0.5, 0.3] },
      { photo: "couple-evening-lights", focus: [0.5, 0.3] },
      { photo: "couple-tea-field-close", focus: [0.5, 0.35] },
    ],
    card: { photo: "couple-ankara-leaning", focus: [0.5, 0.35] },
  },
  {
    slug: "events",
    group: "photography",
    name: "Events",
    menu: "Small, corporate and large",
    summary: "Small, corporate and large",
    title: "Your *event,* from setup to goodbye",
    lead: "Birthdays, launches, conferences and big celebrations, with a team sized for the crowd.",
    hero: { photo: "wedding-party-dancing", focus: [0.5, 0.6] },
    kindsTitle: "Three sizes of event",
    kinds: [
      {
        name: "Small events",
        text: "Birthdays, baby showers, anniversaries, proposals and ordinations.",
        photo: "couple-evening-lights",
        focus: [0.5, 0.25],
      },
      {
        name: "Corporate events",
        text: "Launches, conferences and team days.",
        photo: "corporate-group-photo",
        focus: [0.5, 0.4],
      },
      {
        name: "Large events",
        text: "Many guests and more than one place. Priced by quote.",
        photo: "wedding-party-lodge",
      },
    ],
    quoteFor: "Every large event is different",
    prices: "events",
    covers: [
      "Hours of coverage and the start time",
      "How many photographers and video people come",
      "Edited photos, sent as soft copies",
      "An event film, if you want one",
      "Livestream for people who cannot attend",
      transport,
    ],
    gallery: [
      { photo: "couple-evening-lights", focus: [0.5, 0.35] },
      { photo: "wedding-party-dancing", focus: [0.45, 0.6] },
      { photo: "corporate-group-photo", focus: [0.5, 0.42] },
      { photo: "bridesmaids-coral-row" },
      { photo: "groomsmen-on-lawn", focus: [0.5, 0.65] },
    ],
    card: { photo: "wedding-party-dancing", focus: [0.5, 0.6] },
  },
  {
    slug: "outdoor",
    group: "photography",
    name: "Outdoor shoots",
    menu: "10 or 15 edited photos",
    summary: "From KSh 5,000",
    title: "Portraits in the *open* air",
    lead: "Choose a place you love, or ask us for one. You get 10 or 15 edited photos.",
    hero: { photo: "couple-evening-garden-kiss", focus: [0.5, 0.35] },
    kindsTitle: "Good reasons to go outside",
    kinds: [
      {
        name: "Couples",
        text: "Engagements, anniversaries, or just because.",
        photo: "couple-tea-field-gaze",
        focus: [0.5, 0.35],
      },
      {
        name: "One person",
        text: "Birthdays, graduations and portraits for work.",
        photo: "groom-maroon-suit",
        focus: [0.5, 0.3],
      },
      {
        name: "Friends and family",
        text: "Bring everyone. Tell us how many people are coming.",
        photo: "two-men-suits-garden",
        focus: [0.5, 0.35],
      },
    ],
    quoteFor: "Every place is different",
    prices: "outdoor",
    covers: [
      "10 or 15 edited photos, sent as soft copies",
      "The place, the date and the start time",
      "Makeup before the shoot, if you want it",
      "Outfits you can hire",
      transport,
    ],
    gallery: [
      { photo: "couple-tea-field-close", focus: [0.5, 0.35] },
      { photo: "groom-maroon-suit", focus: [0.5, 0.35] },
      { photo: "couple-ankara-embrace", focus: [0.5, 0.35] },
      { photo: "two-men-suits-garden", focus: [0.5, 0.35] },
      { photo: "couple-tea-field-smiling", focus: [0.5, 0.3] },
    ],
    card: { photo: "couple-tea-field-close", focus: [0.5, 0.35] },
  },
  {
    slug: "event-films",
    group: "videography",
    name: "Event films",
    menu: "Weddings, parties and launches",
    summary: "Weddings, birthdays, launches and conferences",
    title: "Films of the *whole* day",
    lead: "Weddings, birthdays, launches and conferences, filmed and edited by the same team.",
    hero: { photo: "wedding-party-dancing", focus: [0.5, 0.75] },
    kindsTitle: "What we film",
    kinds: [
      {
        name: "Highlight film",
        text: "A short film you can share on WhatsApp and Instagram.",
        photo: "groom-lifting-bride-lavender",
        focus: [0.5, 0.4],
      },
      {
        name: "Full ceremony",
        text: "The complete service and speeches, start to end.",
        photo: "couple-garden-seated",
        focus: [0.55, 0.4],
      },
      {
        name: "Company events",
        text: "Launches, conferences and team days.",
        photo: "corporate-group-photo",
        focus: [0.5, 0.4],
      },
    ],
    quoteFor: "Every film is different",
    covers: [
      "Length of the finished film",
      "How many cameras and video people come",
      "Music, titles and colour editing",
      "Drone shots, where flying is allowed",
      "Livestream for people who cannot attend",
      transport,
    ],
    gallery: [
      { photo: "couple-evening-garden-fence", focus: [0.47, 0.5] },
      { photo: "bridesmaids-coral-row" },
      { photo: "couple-garden-wedding-tree", focus: [0.5, 0.3] },
      { photo: "wedding-party-lodge" },
      { photo: "couple-ankara-embrace", focus: [0.5, 0.35] },
    ],
  },
  {
    slug: "music-videos",
    group: "videography",
    name: "Music videos",
    menu: "For artists and choirs",
    summary: "For artists, bands and choirs",
    title: "Your song, in *pictures*",
    lead: "Music videos for artists, bands and choirs, in the studio or outdoors.",
    hero: { photo: "man-red-blazer-studio", focus: [0.5, 0.25] },
    kindsTitle: "Who we film",
    kinds: [
      {
        name: "Artists",
        text: "One singer, a few outfits, a strong look.",
        photo: "man-green-backdrop-studio",
        focus: [0.5, 0.25],
      },
      {
        name: "Bands",
        text: "Everyone playing, with more than one camera angle.",
        photo: "man-suit-blue-studio",
        focus: [0.5, 0.2],
      },
      {
        name: "Choirs",
        text: "Matching outfits, a wide view and clear faces.",
        photo: "bridesmaids-green-row",
      },
    ],
    quoteFor: "Every song is different",
    covers: [
      "Planning the look before the day",
      "Studio or outdoor filming, or both",
      "How many cameras and video people come",
      "Makeup and outfits, if you want them",
      "Editing, titles and colour",
      transport,
    ],
    gallery: [
      { photo: "man-red-blazer-studio", focus: [0.5, 0.4] },
      { photo: "woman-yellow-gown-studio", focus: [0.45, 0.3] },
      { photo: "man-suit-blue-studio", focus: [0.5, 0.25] },
      { photo: "couple-evening-garden-kiss", focus: [0.5, 0.35] },
      { photo: "man-green-backdrop-studio", focus: [0.5, 0.3] },
    ],
  },
  {
    slug: "podcasts",
    group: "videography",
    name: "Podcasts and livestreaming",
    menu: "Recorded or live",
    summary: "Recorded in the studio, or streamed live",
    title: "Talk to people who are *not* in the room",
    lead: "Podcasts recorded in the studio, and events streamed live to people far away.",
    hero: { photo: "man-black-tuxedo-portrait", focus: [0.57, 0.3] },
    kindsTitle: "Recorded or live",
    kinds: [
      {
        name: "Podcasts",
        text: "Recorded in the studio, then edited and sent to you.",
        photo: "man-suit-blue-studio",
        focus: [0.5, 0.2],
      },
      {
        name: "Family livestreams",
        text: "Weddings and ceremonies, for relatives who cannot travel.",
        photo: "bride-and-bridesmaids-coral",
        focus: [0.5, 0.4],
      },
      {
        name: "Company livestreams",
        text: "Conferences, launches and meetings.",
        photo: "corporate-group-photo",
        focus: [0.5, 0.4],
      },
    ],
    quoteFor: "Every show is different",
    covers: [
      "How long you record or stream for",
      "How many cameras and microphones you need",
      "Where people will watch",
      "Editing, titles and short clips",
      "The internet at the place, checked before the day",
      transport,
    ],
    gallery: [
      { photo: "man-red-backdrop-studio", focus: [0.5, 0.4] },
      { photo: "man-suit-blue-studio", focus: [0.5, 0.25] },
      { photo: "corporate-group-photo", focus: [0.5, 0.42] },
      { photo: "man-black-tuxedo-portrait", focus: [0.57, 0.3] },
      { photo: "woman-yellow-gown-studio", focus: [0.45, 0.3] },
    ],
  },
  {
    slug: "drone",
    group: "videography",
    name: "Drone",
    menu: "Venues and wide views",
    summary: "Venues, land and wide views from above",
    title: "See it from *above*",
    lead: "Drone photos and film of venues, land and big gatherings, where flying is allowed.",
    hero: { photo: "bride-white-house", focus: [0.5, 0.5] },
    kindsTitle: "What we fly over",
    kinds: [
      {
        name: "Weddings and events",
        text: "The whole venue, the guests and the convoy.",
        photo: "wedding-party-lodge",
      },
      {
        name: "Venues and homes",
        text: "Show guests or buyers how the place is laid out.",
        photo: "bride-white-house",
      },
      {
        name: "Land",
        text: "Plots, farms and building sites, seen whole.",
        photo: "couple-tea-field-smiling",
        focus: [0.2, 0.7],
      },
    ],
    quoteFor: "Every flight is different",
    covers: [
      "The place, checked first to see if flying is allowed",
      "Photos, film, or both",
      "How long we fly",
      "Editing, music and colour",
      transport,
    ],
    gallery: [
      { photo: "bride-cathedral-veil", focus: [0.5, 0.5] },
      { photo: "bride-white-house" },
      { photo: "wedding-party-lodge" },
      { photo: "bride-ballgown-side-lawn" },
      { photo: "couple-evening-garden-fence", focus: [0.47, 0.5] },
    ],
  },
  {
    slug: "social-media",
    group: "videography",
    name: "Social media content",
    menu: "Invitations, house tours, ads",
    summary: "Video invitations, office and house tours, ads",
    title: "Short films people *share*",
    lead: "Video invitations, office and house tours, and ads, made to fit a phone screen.",
    hero: { photo: "couple-evening-lights", focus: [0.5, 0.25] },
    kindsTitle: "What we make",
    kinds: [
      {
        name: "Video invitations",
        text: "Invite guests to a wedding, ruracio or birthday.",
        photo: "couple-foreheads-ivy",
        focus: [0.5, 0.3],
      },
      {
        name: "Office and house tours",
        text: "Walk people through the place before they visit.",
        photo: "bride-white-house",
      },
      {
        name: "Ads",
        text: "Show a product, a shop or a service.",
        photo: "woman-yellow-gown-studio",
        focus: [0.45, 0.3],
      },
    ],
    quoteFor: "Every idea is different",
    covers: [
      "How many videos you need, and how long each one is",
      "The words and the plan before filming",
      "Filming in the studio or at your place",
      "Editing, music, titles and captions",
      transport,
    ],
    gallery: [
      { photo: "couple-foreheads-ivy", focus: [0.5, 0.35] },
      { photo: "man-green-backdrop-studio", focus: [0.5, 0.3] },
      { photo: "couple-evening-lights", focus: [0.5, 0.25] },
      { photo: "woman-yellow-gown-studio", focus: [0.45, 0.3] },
      { photo: "couple-tea-field-gaze", focus: [0.5, 0.35] },
    ],
  },
];

export const photography = services.filter((s) => s.group === "photography");
export const videography = services.filter((s) => s.group === "videography");
export const getService = (slug: string) => services.find((s) => s.slug === slug);
