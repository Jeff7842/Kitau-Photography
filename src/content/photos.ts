/**
 * Every photo on the website, in one list.
 *
 * To add one: run `npm run photos -- "<folder>"`, then add a line here with the
 * file name (without .webp), its size, its type and a short description.
 * The description ("alt") is read aloud to blind visitors and read by Google.
 * The order here is the order on the Portfolio page.
 */
export type PhotoType = "weddings" | "events" | "studio" | "outdoor";

export type PhotoInfo = {
  width: number;
  height: number;
  type: PhotoType;
  alt: string;
};

export const photos = {
  "couple-evening-garden-fence": { width: 2000, height: 1333, type: "weddings", alt: "Bride and groom holding each other in a garden at dusk" },
  "wedding-party-dancing": { width: 2000, height: 1379, type: "events", alt: "Bride dancing outdoors with the wedding party" },
  "couple-ankara-embrace": { width: 1333, height: 2000, type: "outdoor", alt: "Woman in ankara print with her arms around her partner" },
  "bride-off-shoulder-gown-lodge": { width: 1600, height: 2000, type: "weddings", alt: "Bride in an off-shoulder gown on a stone path" },
  "woman-yellow-gown-studio": { width: 1275, height: 2000, type: "studio", alt: "Woman in a yellow gown against a green studio backdrop" },
  "bridesmaids-coral-row": { width: 2000, height: 1375, type: "weddings", alt: "Bride and five bridesmaids in coral and red gowns" },
  "couple-tea-field-gaze": { width: 1600, height: 2000, type: "outdoor", alt: "Couple looking at each other in a tea field" },
  "man-suit-blue-studio": { width: 1023, height: 1280, type: "studio", alt: "Man in a dark suit beside a chair under blue studio light" },
  "bride-ivy-wall": { width: 1335, height: 2000, type: "weddings", alt: "Bride with a bouquet beside an ivy wall" },
  "wedding-party-lodge": { width: 2000, height: 1344, type: "weddings", alt: "Bride, groom and wedding party laughing on a lawn" },
  "couple-navy-suit-garden": { width: 1335, height: 2000, type: "weddings", alt: "Groom in a navy suit with his bride in a garden" },
  "man-red-backdrop-studio": { width: 1492, height: 2000, type: "studio", alt: "Man in a white shirt seated against a red backdrop" },
  "bride-ballgown-from-behind": { width: 1333, height: 2000, type: "weddings", alt: "Bride in a full ball gown seen from behind" },
  "groom-navy-suit-portrait": { width: 1335, height: 2000, type: "weddings", alt: "Groom in a navy suit buttoning his jacket" },
  "groomsmen-on-lawn": { width: 1311, height: 2000, type: "weddings", alt: "Groom with his groomsmen on a lawn" },
  "couple-evening-garden-kiss": { width: 1468, height: 2000, type: "outdoor", alt: "Couple kissing in a garden in the evening" },
  "couple-evening-lights": { width: 1333, height: 2000, type: "events", alt: "Couple under warm lights at an evening event" },
  "bride-gown-back-detail": { width: 1333, height: 2000, type: "weddings", alt: "Back detail of a bride's gown in a garden" },
  "two-men-suits-garden": { width: 1600, height: 2000, type: "outdoor", alt: "Two men in suits standing in a garden" },
  "groom-lifting-bride-lavender": { width: 1333, height: 2000, type: "weddings", alt: "Groom lifting his bride beside lavender at dusk" },
  "corporate-group-photo": { width: 2000, height: 1333, type: "events", alt: "Large group photo at a corporate event" },
  "bride-veil-flying-stone-path": { width: 2000, height: 1333, type: "weddings", alt: "Bride and groom with a long veil lifted by the wind" },
  "couple-garden-wedding-tree": { width: 1333, height: 2000, type: "weddings", alt: "Bride and groom under a flowering tree" },
  "man-green-backdrop-studio": { width: 1023, height: 1280, type: "studio", alt: "Man posing on white blocks against a green backdrop" },
  "couple-holding-hands-garden": { width: 1600, height: 2000, type: "weddings", alt: "Bride and groom holding hands and looking at each other" },
  "couple-ankara-leaning": { width: 1333, height: 2000, type: "outdoor", alt: "Couple in ankara and blue, leaning on each other" },
  "couple-veil-embrace": { width: 1335, height: 2000, type: "weddings", alt: "Groom kissing his bride's forehead under her veil" },
  "man-black-tuxedo-portrait": { width: 1024, height: 1280, type: "studio", alt: "Studio portrait of a man in a black tuxedo" },
  "couple-tea-field-smiling": { width: 1600, height: 2000, type: "outdoor", alt: "Couple smiling in a tea field" },
  "bride-lace-gown-bouquet": { width: 1335, height: 2000, type: "weddings", alt: "Bride in a lace gown holding a bouquet" },
  "couple-garden-seated": { width: 2000, height: 1333, type: "weddings", alt: "Bride and groom smiling together on a lawn" },
  "couple-foreheads-ivy": { width: 1600, height: 2000, type: "weddings", alt: "Bride and groom with their foreheads together" },
  "man-red-blazer-studio": { width: 1024, height: 1280, type: "studio", alt: "Man in a red blazer walking under a studio light" },
  "bride-behind-bouquet": { width: 1333, height: 2000, type: "weddings", alt: "Bride hiding her face behind a white bouquet" },
  "couple-tea-field-close": { width: 1600, height: 2000, type: "outdoor", alt: "Close portrait of a couple in a tea field" },
  "bridesmaids-green-row": { width: 2000, height: 1365, type: "weddings", alt: "Bride with bridesmaids in green satin gowns" },
  "bride-ballgown-side-lawn": { width: 2000, height: 1333, type: "weddings", alt: "Bride in a ball gown on a wide lawn" },
  "couple-ivy-poolside": { width: 1335, height: 2000, type: "weddings", alt: "Bride and groom beside an ivy wall" },
  "couple-pool-garden": { width: 1600, height: 2000, type: "weddings", alt: "Bride and groom beside a garden pool" },
  "bride-and-bridesmaids-coral": { width: 1333, height: 2000, type: "weddings", alt: "Bride laughing with bridesmaids in coral gowns" },
  "bride-ballgown-portrait": { width: 1345, height: 2000, type: "weddings", alt: "Bride in a pale ball gown looking down" },
  "groom-maroon-suit": { width: 1600, height: 2000, type: "outdoor", alt: "Man in a maroon suit adjusting his tie" },
  "couple-white-tuxedo-ballgown": { width: 1333, height: 2000, type: "weddings", alt: "Groom in a white tuxedo with his bride" },
  "couple-lace-sleeves-close": { width: 1335, height: 2000, type: "weddings", alt: "Bride and groom with their heads together" },
  "bride-ballgown-wide-lawn": { width: 2000, height: 1333, type: "weddings", alt: "Bride standing in a garden with flowering trees" },
  "bride-white-house": { width: 2000, height: 1335, type: "weddings", alt: "Couple kissing on a lawn in front of a white house" },
  "bride-cathedral-veil": { width: 1333, height: 2000, type: "weddings", alt: "Bride with a cathedral veil on a stone path" },
  "couple-blue-suit-garden": { width: 1335, height: 2000, type: "weddings", alt: "Groom in a blue suit standing with his bride" },
  "couple-lodge-embrace": { width: 1333, height: 2000, type: "weddings", alt: "Bride and groom embracing outside a lodge" },
  "couple-laughing-garden": { width: 1335, height: 2000, type: "weddings", alt: "Bride and groom laughing together" },
  "couple-holding-hands-trees": { width: 1600, height: 2000, type: "weddings", alt: "Bride and groom holding hands among trees" },
  "founder-portrait": { width: 1024, height: 1280, type: "studio", alt: "Studio portrait of a man in a patterned black tuxedo" },
} as const satisfies Record<string, PhotoInfo>;

export type PhotoName = keyof typeof photos;
