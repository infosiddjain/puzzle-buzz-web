import type { Metadata } from "next";
import Link from "next/link";
import { mdiArrowLeft, mdiShieldCheck } from "@mdi/js";
import Icon from "../Icon";
import { SITE, SiteFooter, SiteHeader } from "../site";

export const metadata: Metadata = {
  title: "Privacy Policy — Puzzle Buzz",
  description: "How Puzzle Buzz handles your data: no accounts, no ads, no tracking.",
};

const SECTIONS = [
  {
    title: "1. What the app stores",
    body: "To save your progress, the Puzzle Buzz app keeps the following on your device only:",
    bullets: [
      "Your chosen player name and avatar",
      "Coins, XP, level, stars and achievements",
      "Game statistics such as games played and accuracy",
      "Your Daily Buzz history and the questions in your Memory Vault",
      "Your settings, reminder time and favourite puzzle types",
      "How many times you have opened the app, when you first opened it, and when it last had an error, used only to decide when to show Google Play’s rating card",
    ],
  },
  {
    title: "2. What we don’t collect",
    body: "The app does not send your personal data to us or sell it. It has no user accounts, no advertising SDKs and no analytics or tracking tools. It never accesses your contacts, location, camera or photos.",
  },
  {
    title: "3. Notifications",
    body: "The app’s daily question is off until you turn it on. It is created and scheduled on your phone, with no push service involved. You can turn it off in Profile or in your phone’s settings.",
  },
  {
    title: "4. Ratings, sharing and links",
    body: "The app may show Google Play’s own rating card. Anything you enter there goes to Google under Google’s privacy policy. The app isn’t told whether you rated it or what you wrote. Links to Google Play, our website and social media pages open outside the app, where those services’ own privacy policies apply. Sharing opens your phone’s share sheet; we aren’t told who you share with.",
  },
  {
    title: "5. This website",
    body: "This site sets no cookies and uses no analytics. Today’s puzzle saves your streak in your own browser; clearing your browser data removes it. Our hosting provider, Vercel, processes technical data such as IP addresses to deliver the site and keep it secure.",
  },
  {
    title: "6. When you contact us",
    body: "If you send the contact form, your name, email address, topic and message go over an encrypted connection to the form service that delivers them to us. We use them only to reply, and never add you to a mailing list. Email us to have your message deleted.",
  },
  {
    title: "7. Children’s privacy",
    body: "Puzzle Buzz is suitable for all ages, and playing it sends us no personal information. Children should ask a parent before using the contact form.",
  },
  {
    title: "8. Your control",
    body: "You can erase your saved progress at any time from Profile › Reset progress. Uninstalling the app also removes all data stored by it.",
  },
  {
    title: "9. Changes to this policy",
    body: "If we update this policy, we will change the date at the top of this page. Significant changes will be highlighted inside the app.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.3),transparent_65%)]" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-dim hover:text-white">
            <Icon path={mdiArrowLeft} className="h-4 w-4" />
            Back to home
          </Link>
          <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.2em] text-gold">Privacy policy</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Your data stays yours</h1>
          <p className="mt-4 text-lg text-dim">Last updated {SITE.policyUpdated}</p>

          <div className="mt-10 flex items-center gap-4 rounded-3xl border border-success/35 bg-success/10 p-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-success/20 text-success">
              <Icon path={mdiShieldCheck} className="h-8 w-8" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold">Privacy in short</h2>
              <p className="text-dim">No accounts. No ads. No tracking. Your progress stays on your device.</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {SECTIONS.map(s => (
              <section key={s.title} className="rounded-3xl border border-white/10 bg-surface p-6">
                <h2 className="text-lg font-extrabold">{s.title}</h2>
                <p className="mt-2 text-dim">{s.body}</p>
                {s.bullets && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-dim marker:text-primary">
                    {s.bullets.map(b => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <section className="rounded-3xl border border-white/10 bg-surface p-6">
              <h2 className="text-lg font-extrabold">10. Contact</h2>
              <p className="mt-2 text-dim">
                Questions about privacy? Email us at{" "}
                <a href={`mailto:${SITE.supportEmail}`} className="font-bold text-gold">
                  {SITE.supportEmail}
                </a>{" "}
                or use the{" "}
                <Link href="/contact" className="font-bold text-gold">
                  contact form
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
