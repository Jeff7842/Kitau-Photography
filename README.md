# Kitau Photography

The website for Kitau Photography: weddings, portraits, events and films, from two studios in Ruiru and Thika.

This branch holds the **marketing pages**, the public part that anyone can open.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.18 or newer. Node.js is the engine that runs the project's tools.

```bash
git clone https://github.com/Jeff7842/Kitau-Photography.git
cd Kitau-Photography
git switch marketing      # not needed once marketing is merged into main
npm install               # downloads the tools listed in package.json
npm run dev               # starts the site
```

Open http://localhost:3000. Save a file and the page updates by itself. Press `Ctrl + C` to stop.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site while you work on it |
| `npm run build` | Makes the finished, fast version |
| `npm run start` | Runs the finished version |
| `npm run lint` | Looks for common mistakes in the code |
| `npm run typecheck` | Checks that the pieces fit together (TypeScript) |
| `npm test` | Tests the phone number and WhatsApp message code |
| `npm run photos -- "folder"` | Makes small WebP copies of camera photos |

GitHub runs the checks by itself on every pull request.

## What it is built with

| Tool | Its job, if the site were a house |
| --- | --- |
| [Next.js](https://nextjs.org) and React | The frame: pages, addresses, fast loading |
| TypeScript | The inspector who spots a wrong part before it is fitted |
| [Tailwind CSS](https://tailwindcss.com) | The paint and spacing |
| [Preline](https://preline.co) | The doors: menus and accordions that open with mouse, touch and keyboard |
| [GSAP](https://gsap.com) | The movement when you scroll |
| [Iconify](https://iconify.design) (Phosphor icons) | The small signs: arrows, ticks, phone |

## Where things are

```
src/
  content/      The words, prices and photo list. Change text HERE first.
  app/          One folder for each page address. app/pricing is /pricing.
  components/
    ui/         Small parts: button, icon, photo, heading
    site/       The header, menus and footer on every page
    sections/   Big parts: price list, quote form, gallery
    motion/     All the GSAP animations
  lib/          Helpers: phone numbers, page titles, switches
public/photos/  The WebP photos
scripts/        The photo tool
```

Common changes:

- **A price:** `src/content/prices.ts`. Every page that shows it updates.
- **Phone, address, social pages:** `src/content/site.ts`.
- **A service page:** `src/content/services.ts`.
- **A colour or text size:** the top of `src/app/globals.css`.

## Adding photos

1. Run `npm run photos -- "path/to/your/folder"`. It makes copies up to 2000 pixels, removes hidden details such as GPS location, and never touches the originals.
2. Add each new photo to `src/content/photos.ts` with its size, type and a short description. Blind visitors hear the description, and Google reads it.

Only add photos of people who agreed to be on the website.

## Fonts

Kitau's own fonts are paid fonts and this repository is public, so **the files are never committed**. Git ignores them. Without them the site uses free stand-ins, so it always works.

To switch them on, put the licensed web files in `public/fonts/brand/` with these exact names, then restart:

- `mograph.woff2`
- `galano-grotesque-bold.woff2`
- `sans-kitau.woff2`

The stand-ins (Questrial, Poppins, Arimo, Figtree) are free. Their licences are in `src/fonts/licences`.

## Sample content

The opening hours, story, team and reviews are samples. You see them with `npm run dev`. The finished build hides them, so an invented word cannot reach a client.

Settings live in `.env.local`. Copy `.env.example` to start.

## Branches

| Branch | For |
| --- | --- |
| `main` | Finished work only |
| `marketing` | The public pages |
| `dashboard` | The staff dashboards |
| `photo-selection` | Clients choosing their photos |
| `contact` | The contact page and the booking form |

Work on the matching branch, push it, then open a pull request into `main`. When `main` changes, bring it into your branch with `git merge origin/main`.

## Before the site goes live

- [ ] Buy web licences for the fonts and add the files on the server
- [ ] Confirm the opening hours, story and team, and collect real reviews
- [ ] Add the TikTok, Facebook and Instagram addresses
- [ ] Have someone qualified check `/privacy` and `/terms`, which are drafts
- [ ] Set `NEXT_PUBLIC_SITE_URL`. Until then Google is told not to list the site
- [ ] Connect the forms to a server. For now they write a WhatsApp message and store nothing
