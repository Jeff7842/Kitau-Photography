import { existsSync } from "node:fs";
import path from "node:path";
import localFont from "next/font/local";

/**
 * The free stand-in fonts. These are in the repository and always work.
 */
const questrial = localFont({
  src: "../fonts/Questrial-Regular.woff2",
  weight: "400",
  variable: "--font-questrial",
});
const poppins = localFont({
  src: "../fonts/Poppins-Bold.woff2",
  weight: "700",
  variable: "--font-poppins",
});
const arimo = localFont({
  src: "../fonts/Arimo-Bold.woff2",
  weight: "700",
  variable: "--font-arimo",
});
const figtree = localFont({
  src: "../fonts/Figtree-Variable.woff2",
  weight: "300 900",
  variable: "--font-figtree",
});

export const standInFonts = [questrial, poppins, arimo, figtree]
  .map((font) => font.variable)
  .join(" ");

/**
 * Kitau's own fonts. They are paid fonts, so the files are never committed.
 * Put them in public/fonts/brand/ with these names and they switch on at the
 * next build. If a file is missing, the stand-in is used and nothing breaks.
 */
const brandFonts = [
  { family: "Mograph", file: "mograph.woff2", weight: 400 },
  {
    family: "Galano Grotesque",
    file: "galano-grotesque-bold.woff2",
    weight: 700,
    // Only these characters use this font; symbols and accents use the stand-in.
    // Delete this line once the full licensed file is in place.
    range: "U+20-24,U+26-3B,U+3F-5D,U+5F,U+61-7B,U+7D,U+2013-2014,U+2018-2019,U+201C-201D",
  },
  { family: "Sans Kitau", file: "sans-kitau.woff2", weight: 700 },
];

export const brandFontCss = brandFonts
  .filter(({ file }) => existsSync(path.join(process.cwd(), "public/fonts/brand", file)))
  .map(
    ({ family, file, weight, range }) =>
      `@font-face{font-family:"${family}";src:url("/fonts/brand/${file}") format("woff2");` +
      `font-weight:${weight};font-display:swap;${range ? `unicode-range:${range};` : ""}}`,
  )
  .join("");
