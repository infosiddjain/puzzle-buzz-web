import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../site";
import DailyPuzzle from "./DailyPuzzle";

export const metadata: Metadata = {
  title: "Today’s Puzzle — Puzzle Buzz",
  description: "One short puzzle a day. Type your answer, keep your streak and come back tomorrow for the next one.",
};

export default function DailyPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto min-h-[70vh] max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Today’s puzzle</h1>
        <p className="mb-8 mt-3 text-lg text-dim">One a day, the same for everyone. Your streak is saved in this browser only.</p>
        <DailyPuzzle />
      </main>
      <SiteFooter />
    </>
  );
}
