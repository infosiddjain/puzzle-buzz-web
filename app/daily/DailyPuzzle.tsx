"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { mdiCheckCircle, mdiFire, mdiLightbulbOnOutline } from "@mdi/js";
import Icon from "../Icon";
import { dayKey, dayNumber, isRight, puzzleFor } from "./puzzles";

type Saved = { day: string; solved: boolean; streak: number };

const KEY = "puzzlebuzz:daily";
const listeners = new Set<() => void>();
// Used when the browser blocks storage, so the puzzle still works for this visit.
let memory = "";

function read() {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

function write(value: Saved) {
  memory = JSON.stringify(value);
  try {
    localStorage.setItem(KEY, memory);
  } catch {}
  listeners.forEach(l => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  // A tab left open overnight should show the new puzzle when it is looked at again.
  document.addEventListener("visibilitychange", l);
  return () => {
    listeners.delete(l);
    document.removeEventListener("visibilitychange", l);
  };
}

function parse(raw: string): Saved | null {
  try {
    const s = JSON.parse(raw) as Saved;
    return /^\d{4}-\d\d-\d\d$/.test(s?.day) && Number.isFinite(s.streak) ? s : null;
  } catch {
    return null;
  }
}

export default function DailyPuzzle() {
  // The date is the visitor's own, so it is only known in the browser.
  const today = useSyncExternalStore(subscribe, () => dayKey(), () => null);
  const raw = useSyncExternalStore(subscribe, read, () => "");
  if (!today) return <div className="min-h-[22rem] rounded-3xl border border-white/10 bg-surface" aria-busy="true" />;
  return <Puzzle key={today} today={today} saved={parse(raw)} />;
}

function Puzzle({ today, saved }: { today: string; saved: Saved | null }) {
  const puzzle = puzzleFor(today);
  const [guess, setGuess] = useState("");
  const [wrong, setWrong] = useState("");
  const [hint, setHint] = useState(false);

  const gap = saved ? dayNumber(today) - dayNumber(saved.day) : Infinity;
  const finished = gap === 0;
  const streak = saved && gap <= 1 ? saved.streak : 0;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!guess.trim()) return;
    if (isRight(puzzle, guess)) write({ day: today, solved: true, streak: streak + 1 });
    else setWrong(guess.trim());
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-10">
      <p className="flex items-center gap-2 font-extrabold text-dim">
        <Icon path={mdiFire} className={`h-6 w-6 ${streak ? "text-[#fb923c]" : "text-muted"}`} />
        {streak ? `${streak}-day streak` : "Solve it to start a streak"}
      </p>
      <h2 className="mt-5 text-2xl font-black leading-snug text-balance sm:text-3xl">{puzzle.q}</h2>

      {finished ? (
        <div className="mt-8" role="status">
          <p className="flex items-center gap-3 text-3xl font-black capitalize text-gold">
            {saved?.solved && <Icon path={mdiCheckCircle} className="h-8 w-8 text-success" />}
            {puzzle.answers[0]}
          </p>
          <p className="mt-3 text-lg text-dim">{puzzle.why}</p>
          <p className="mt-6 font-bold">The next puzzle arrives at midnight.</p>
        </div>
      ) : (
        <>
          <form onSubmit={submit} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <label className="flex-1">
              <span className="sr-only">Your answer</span>
              <input
                value={guess}
                onChange={e => {
                  setGuess(e.target.value);
                  setWrong("");
                }}
                placeholder="Your answer"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                maxLength={30}
                aria-invalid={!!wrong}
                aria-describedby="feedback"
                className={`h-14 w-full rounded-2xl border bg-bg-alt px-5 text-lg font-bold outline-none placeholder:text-muted focus:border-primary ${
                  wrong ? "border-error" : "border-white/20"
                }`}
              />
            </label>
            <button type="submit" className="h-14 rounded-2xl bg-gold px-8 text-lg font-black text-bg transition hover:brightness-110">
              Check
            </button>
          </form>
          <p id="feedback" aria-live="polite" className="mt-3 min-h-6 font-bold text-[#fb7185]">
            {wrong && `“${wrong}” isn’t it. Try again.`}
          </p>
          {hint && <p className="mt-2 text-lg text-dim">{puzzle.hint}</p>}
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-bold text-dim">
            {!hint && (
              <button type="button" onClick={() => setHint(true)} className="flex min-h-11 items-center gap-2 hover:text-white">
                <Icon path={mdiLightbulbOnOutline} className="h-5 w-5" />
                Give me a hint
              </button>
            )}
            <button
              type="button"
              onClick={() => write({ day: today, solved: false, streak: 0 })}
              className="min-h-11 hover:text-white"
            >
              Show the answer{streak ? " and end my streak" : ""}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
