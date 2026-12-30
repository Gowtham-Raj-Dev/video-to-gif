import Link from "next/link";
import { Logo } from "@/components/Logo";
import { GithubIcon, GridIcon } from "@/components/Icons";
import { HeartButton } from "@/components/HeartButton";
import { ContactLinks } from "@/components/ContactLinks";
import { GUIDES, NETWORK, SITE, VIDEO_TO_IMAGES_URL } from "@/lib/site";
import { KEYWORD_PAGES, TOOLS } from "@/lib/tools";

const columns = [
  {
    title: "Tools",
    links: TOOLS.map((t) => ({ label: t.name, href: `/${t.slug}/` })),
  },
  {
    title: "Resources",
    links: [
      ...KEYWORD_PAGES.map((t) => ({ label: t.name, href: `/${t.slug}/` })),
      { label: "All Tools", href: "/tools/" },
      { label: "Features", href: "/#features" },
      { label: "How It Works", href: "/#how-it-works" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/#faq" },
      { label: "About", href: "/about/" },
      { label: "Contact", href: "/contact/" },
      { label: "Privacy Policy", href: "/privacy/" },
      { label: "Terms", href: "/terms/" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--border)] surface-alt">
      <div className="container-px pb-8 pt-[50px]">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {SITE.tagline} Files are processed on your device with ffmpeg, never
              uploaded, and downloaded without a watermark.
            </p>
            <a
              href={VIDEO_TO_IMAGES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-start gap-3 rounded-lg border border-accent/20 bg-accent/5 p-3 transition-colors hover:border-accent/40 hover:bg-accent/10"
            >
              <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md bg-gradient-to-br from-purple-400 to-indigo-500 text-white shadow-sm shadow-accent/20">
                <GridIcon className="h-4 w-4" />
              </div>
              <div>
                <span className="block text-sm font-semibold text-accent">
                  Video to Images <span className="ml-1 text-[10px]">✨ New</span>
                </span>
                <span className="mt-0.5 block text-xs text-muted">
                  Extract frames from video, plus image tools
                </span>
              </div>
            </a>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-[color:var(--fg)]">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted transition hover:text-accent"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <nav aria-label="Guides">
            <h3 className="text-sm font-semibold text-[color:var(--fg)]">Guides</h3>
            <ul className="mt-4 space-y-3">
              {GUIDES.map((g) => (
                <li key={g.href}>
                  <a href={g.href} target="_blank" rel="noopener" className="text-sm text-muted transition hover:text-accent">
                    {g.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* CodeLove network with the logo beside it, same as every CodeLove site */}
        <div className="mt-12 grid gap-10 border-t border-[color:var(--border)] pt-8 lg:grid-cols-[1fr_auto] lg:items-start">
          <nav aria-label="CodeLove network">
            <h3 className="text-sm font-semibold text-[color:var(--fg)]">CodeLove network</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {NETWORK.map((n) => (
                <li key={n.href}>
                  <a href={n.href} target="_blank" rel="noopener" className="text-sm text-muted transition hover:text-accent">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-[260px] lg:justify-self-end">
            <a
              href="https://codelove.in"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CodeLove — codelove.in"
              className="block w-fit transition-opacity hover:opacity-85"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/codelove/codelove-footer-on-light.png" alt="CodeLove" width={704} height={144} loading="lazy" className="h-12 w-auto [.dark_&]:hidden" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/codelove/codelove-footer-on-dark.png" alt="CodeLove" width={704} height={144} loading="lazy" className="hidden [.dark_&]:block h-12 w-auto" />
            </a>
            {/* What CodeLove is, in one line — same text on every CodeLove site. */}
            <p className="mt-4 text-sm leading-relaxed text-muted">
              CodeLove makes free web tools, apps and games for creators, students and developers — simple to use, no hidden fees.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[color:var(--border)] pt-6 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} GIF Studio. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5 flex-wrap justify-center">
            Built with <HeartButton /> by{" "}
            <a
              href="https://gowtham.codelove.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[color:var(--fg)] transition hover:text-accent"
            >
              Gowtham
            </a>
            <span className="hidden opacity-50 sm:inline">•</span>
            <a
              href="https://codelove.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[color:var(--fg)] transition hover:text-accent"
            >
              CodeLove
            </a>
            <span className="opacity-50">•</span>
            <ContactLinks className="text-[color:var(--fg)]" />
          </p>
        </div>
      </div>
    </footer>
  );
}
