import Image from "next/image";
import Link from "next/link";
import {
  mdiBriefcaseAccount,
  mdiFacebook,
  mdiGithub,
  mdiGooglePlay,
  mdiInstagram,
  mdiLinkedin,
} from "@mdi/js";
import Icon from "./Icon";

export const SITE = {
  supportEmail: "siddharthgauri.apps@outlook.com",
  policyUpdated: "December 29, 2026",
  developer: "Siddharth Jain",
  developerUrl: "https://sidd-jain-portfolio.vercel.app/",
  playStore: "https://play.google.com/store/apps/details?id=com.puzzlebuzz",
  moreApps: "https://play.google.com/store/apps/developer?id=Siddharth+Gauri",
};

const X_LOGO =
  "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z";

export const SOCIAL_LINKS = [
  { label: "Portfolio", icon: mdiBriefcaseAccount, url: SITE.developerUrl },
  { label: "GitHub", icon: mdiGithub, url: "https://github.com/infosiddjain" },
  { label: "LinkedIn", icon: mdiLinkedin, url: "https://www.linkedin.com/in/infosiddjain/" },
  { label: "X", icon: X_LOGO, url: "https://x.com/infosiddjain" },
  { label: "Instagram", icon: mdiInstagram, url: "https://www.instagram.com/infosiddjain/" },
  { label: "Facebook", icon: mdiFacebook, url: "https://www.facebook.com/infosiddjain" },
  { label: "More apps", icon: mdiGooglePlay, url: SITE.moreApps },
];

const NAV = [
  { href: "/daily", label: "Today’s puzzle" },
  { href: "/#games", label: "Games" },
  { href: "/#how", label: "How to play" },
  { href: "/#about", label: "About" },
  { href: "/#developer", label: "Developer" },
  { href: "/privacy", label: "Privacy" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-white/5 bg-bg/85 backdrop-blur">
        <nav className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="" width={36} height={36} className="rounded-xl" />
            <span className="text-xl font-black">
              Puzzle<span className="text-gold">Buzz</span>
            </span>
          </Link>
          <ul className="hidden items-center gap-6 text-sm font-bold text-dim md:flex">
            {NAV.map(n => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/daily"
            className="rounded-full bg-gradient-to-r from-[#7C3AED] to-[#C026D3] px-4 py-2 text-sm font-extrabold md:hidden"
          >
            Today’s puzzle
          </Link>
        </nav>
      </header>
      {/* Spacer so page content starts below the fixed header */}
      <div aria-hidden="true" className="h-16" />
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted sm:flex-row sm:px-6">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="" width={24} height={24} className="rounded-lg" />
            <span className="font-bold">
              Puzzle<span className="text-gold">Buzz</span> © {new Date().getFullYear()}
            </span>
          </div>
          <span>
            Developed by{" "}
            <a href={SITE.developerUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-dim hover:text-white">
              {SITE.developer}
            </a>
          </span>
        </div>
        <ul className="flex flex-wrap justify-center gap-5 font-bold">
          {NAV.map(n => (
            <li key={n.href}>
              <Link href={n.href} className="hover:text-white">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted sm:flex-row sm:px-6">
        <a href={`mailto:${SITE.supportEmail}`} className="font-bold text-dim hover:text-white">
          {SITE.supportEmail}
        </a>
        <ul className="flex flex-wrap justify-center sm:gap-1">
          {SOCIAL_LINKS.map(l => (
            <li key={l.label}>
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
                className="flex h-11 w-10 items-center justify-center rounded-xl text-dim sm:w-11 transition hover:bg-white/5 hover:text-white"
              >
                <Icon path={l.icon} className="h-5 w-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
