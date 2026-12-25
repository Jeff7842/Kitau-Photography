import Link from "next/link";
import { Move } from "@/components/motion/Move";
import { LogoMark } from "@/components/ui/Logo";
import { footerNav } from "@/content/navigation";
import { branches, samples, site } from "@/content/site";
import { callLink } from "@/lib/contact";
import { flags } from "@/lib/flags";
import { ThemeToggle } from "./ThemeToggle";

const linkClass = "underline-offset-4 hover:underline";

/** Letters are split so they can come up one by one. Screen readers get the whole name. */
function Letters({ word }: { word: string }) {
  return [...word].map((letter, i) => (
    <span key={i} data-move className="inline-block">
      {letter}
    </span>
  ));
}

export function Footer() {
  return (
    <footer className="bg-gold p-2.5 md:p-5">
      <div className="on-ink bg-ink px-5 pt-11 pb-6 text-on-photo md:px-11 md:pt-18 md:pb-7">
        <div className="mx-auto max-w-[82rem]">
          <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1.25fr_1.25fr] lg:gap-10">
            <LogoMark className="size-27.5 text-gold md:size-42" />
            <nav aria-label="Footer">
              <ul className="leading-[1.8]">
                {footerNav.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="type-small space-y-6">
              {branches.map((branch) => (
                <div key={branch.slug}>
                  <p className="type-label">
                    <Link href={`/studio/${branch.slug}`} className={linkClass}>
                      {branch.name}
                    </Link>
                  </p>
                  {branch.short.map((line) => (
                    <p key={line} className="text-ink-muted">
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>
            <div className="type-small space-y-6">
              {flags.showSamples && (
                <div>
                  <p className="type-label">Opening hours (sample)</p>
                  {samples.hours.map((row) => (
                    <p key={row.days} className="text-ink-muted">
                      {row.short}, {row.time}
                    </p>
                  ))}
                </div>
              )}
              <div>
                <p className="type-label">Call or WhatsApp</p>
                <a href={callLink} className={`text-ink-muted ${linkClass}`}>
                  {site.phone}
                </a>
              </div>
              <div>
                <p className="type-label">Follow</p>
                <p className="text-ink-muted">
                  {site.socials.map((social, i) => (
                    <span key={social.name}>
                      {i > 0 && ", "}
                      {social.url ? (
                        <a href={social.url} className={linkClass} target="_blank" rel="noopener">
                          {social.name}
                        </a>
                      ) : (
                        social.name
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>

          <p className="sr-only">{site.name}</p>
          <Move
            kind="type"
            aria-hidden="true"
            className="mt-14 mb-9 font-heading text-[min(5.2rem,21vw)] leading-[0.95] tracking-[-0.035em] text-gold md:mt-24 md:mb-10 md:text-[min(10.3rem,11.3vw)] md:leading-none md:whitespace-nowrap"
          >
            <span className="inline-block overflow-hidden pb-[0.22em] max-md:-mb-[0.22em]">
              <Letters word="Kitau" />
            </span>{" "}
            <br className="md:hidden" />
            <span className="inline-block overflow-hidden pb-[0.22em] max-md:-mb-[0.22em]">
              <Letters word="Photo" />
              <span className="md:hidden">-</span>
            </span>
            <br className="md:hidden" />
            <span className="inline-block overflow-hidden pb-[0.22em]">
              <Letters word="graphy" />
            </span>
          </Move>

          <div className="flex flex-wrap justify-between gap-x-5 gap-y-2.5 text-sm text-ink-muted">
            <span>© 2026 {site.name}</span>
            <ThemeToggle />
            <Link href="/privacy" className={linkClass}>
              Privacy
            </Link>
            <Link href="/terms" className={linkClass}>
              Terms and booking policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
