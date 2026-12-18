"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { LearnUI } from "../../_content/ui";

/**
 * Free perfect pitch test: 24 recorded piano notes (Salamander grand, the
 * app's own samples in public/audio/piano/<midi>.mp3, C3 = 48 to B5 = 83),
 * every pitch class twice in a random octave, never the same pitch class
 * twice in a row. A soft noise burst before each note blurs the previous one,
 * and there is no feedback until the end, so earlier notes are no reference.
 */

const TOTAL = 24;
const LOW = 48;
const HIGH = 83;
/** Note colours as in the app (Note.color), C to B. */
const COLORS = ["#ff3b30", "#ff6600", "#ff9500", "#ffcc00", "#ffd60a", "#34c759", "#00cc99", "#32ade6", "#0080ff", "#007aff", "#af52de", "#cc33cc"];
const WHITE = [0, 2, 4, 5, 7, 9, 11];
const BLACK = [1, 3, null, 6, 8, 10] as const;

type Round = { midi: number; answer: number | null; ms: number | null };
type Phase = "intro" | "loading" | "playing" | "done" | "error";

function makeSequence(): number[] {
  for (;;) {
    const pcs = [...Array(12).keys(), ...Array(12).keys()];
    for (let i = pcs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pcs[i], pcs[j]] = [pcs[j], pcs[i]];
    }
    if (pcs.every((pc, i) => i === 0 || pc !== pcs[i - 1])) {
      return pcs.map((pc) => {
        const octaves = [LOW, LOW + 12, LOW + 24].filter((base) => base + pc <= HIGH);
        return octaves[Math.floor(Math.random() * octaves.length)] + pc;
      });
    }
  }
}

const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));

type Props = {
  strings: LearnUI["test"];
  noteNames: string[];
  pageUrl: string;
  cta: ReactNode;
};

export default function PitchTest({ strings: t, noteNames, pageUrl, cta }: Props) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [rounds, setRounds] = useState<Round[]>([]);
  const [index, setIndex] = useState(0);
  const [replayed, setReplayed] = useState(false);
  const [locked, setLocked] = useState(true);
  const [copied, setCopied] = useState(false);
  const ctx = useRef<AudioContext | null>(null);
  const buffers = useRef<Map<number, AudioBuffer>>(new Map());
  const noise = useRef<AudioBuffer | null>(null);
  const startedAt = useRef(0);
  const voices = useRef<AudioScheduledSourceNode[]>([]);
  const headingRef = useRef<HTMLDivElement>(null);

  const stopAll = () => {
    voices.current.forEach((v) => {
      try {
        v.stop();
      } catch {
        /* already stopped */
      }
    });
    voices.current = [];
  };

  /** Noise mask, then the note. Resolves when the note starts. */
  const play = useCallback((midi: number, withMask: boolean) => {
    const ac = ctx.current;
    const buf = buffers.current.get(midi);
    if (!ac || !buf) return;
    stopAll();
    let at = ac.currentTime + 0.05;
    if (withMask && noise.current) {
      const n = ac.createBufferSource();
      n.buffer = noise.current;
      const g = ac.createGain();
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(0.06, at + 0.05);
      g.gain.linearRampToValueAtTime(0, at + 0.45);
      n.connect(g).connect(ac.destination);
      n.start(at);
      voices.current.push(n);
      at += 0.9;
    }
    const s = ac.createBufferSource();
    s.buffer = buf;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.9, at);
    g.gain.setValueAtTime(0.9, at + 1.3);
    g.gain.linearRampToValueAtTime(0, at + 1.6);
    s.connect(g).connect(ac.destination);
    s.start(at);
    voices.current.push(s);
    const delay = Math.max(0, (at - ac.currentTime) * 1000);
    window.setTimeout(() => {
      startedAt.current = performance.now();
      setLocked(false);
    }, delay);
  }, []);

  const start = async () => {
    setPhase("loading");
    setCopied(false);
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx.current ??= new AC();
      await ctx.current.resume();
      const ac = ctx.current;
      const seq = makeSequence();
      const missing = [...new Set(seq)].filter((m) => !buffers.current.has(m));
      await Promise.all(
        missing.map(async (m) => {
          const res = await fetch(`/audio/piano/${m}.mp3`);
          if (!res.ok) throw new Error(`sample ${m}: ${res.status}`);
          const data = await res.arrayBuffer();
          buffers.current.set(m, await ac.decodeAudioData(data));
        }),
      );
      if (!noise.current) {
        const len = Math.floor(ac.sampleRate * 0.5);
        const nb = ac.createBuffer(1, len, ac.sampleRate);
        const ch = nb.getChannelData(0);
        // Brown-ish noise: softer than white noise.
        let last = 0;
        for (let i = 0; i < len; i++) {
          last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
          ch[i] = last * 3.5;
        }
        noise.current = nb;
      }
      setRounds(seq.map((midi) => ({ midi, answer: null, ms: null })));
      setIndex(0);
      setReplayed(false);
      setLocked(true);
      setPhase("playing");
      play(seq[0], false);
    } catch (e) {
      console.warn(e);
      setPhase("error");
    }
  };

  const answer = (pc: number | null) => {
    if (locked || phase !== "playing") return;
    const ms = performance.now() - startedAt.current;
    stopAll();
    setLocked(true);
    const next = rounds.map((r, i) => (i === index ? { ...r, answer: pc, ms: pc === null ? null : ms } : r));
    setRounds(next);
    if (index + 1 >= TOTAL) {
      setPhase("done");
      return;
    }
    setIndex(index + 1);
    setReplayed(false);
    window.setTimeout(() => play(next[index + 1].midi, true), 350);
  };

  const replay = () => {
    if (replayed || locked) return;
    setReplayed(true);
    setLocked(true);
    play(rounds[index].midi, false);
  };

  const cancel = () => {
    stopAll();
    setPhase("intro");
  };

  useEffect(() => () => stopAll(), []);
  useEffect(() => {
    if (phase === "done") headingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [phase]);

  // ---- result ----
  const exact = rounds.filter((r) => r.answer === r.midi % 12).length;
  const near = rounds.filter((r) => {
    if (r.answer === null) return false;
    const d = Math.abs(r.answer - (r.midi % 12));
    return Math.min(d, 12 - d) <= 1;
  }).length;
  const times = rounds.filter((r) => r.ms !== null).map((r) => r.ms as number);
  const avg = times.length ? times.reduce((a, b) => a + b, 0) / times.length / 1000 : 0;
  const pct = exact / TOTAL;
  const verdict = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : pct >= 0.25 || near / TOTAL >= 0.5 ? 1 : 0;

  const share = async () => {
    const text = fill(t.shareText, { n: exact, total: TOTAL });
    try {
      if (navigator.share) {
        await navigator.share({ text, url: pageUrl });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${pageUrl}`);
      setCopied(true);
    } catch {
      /* share sheet dismissed */
    }
  };

  const card = "gp-card rounded-3xl border border-[var(--color-rule)] bg-[var(--color-bg-lift)]/60 p-6 sm:p-8";
  const btn =
    "gp-btn inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-base font-bold text-white hover:bg-[var(--color-primary-bright)] transition disabled:opacity-50";
  const quiet =
    "gp-btn gp-btn--quiet inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-rule)] bg-[var(--color-bg-lift)] px-5 py-2.5 text-sm font-bold text-[var(--color-text)] hover:bg-[var(--color-surface)] transition disabled:opacity-40";

  const key = (pc: number, black: boolean) => (
    <button
      key={pc}
      type="button"
      onClick={() => answer(pc)}
      disabled={locked}
      className={`pt-key ${black ? "pt-key--black" : ""} flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl border-2 border-[var(--color-rule)] px-1 py-2 text-[13px] sm:text-sm font-bold leading-tight transition disabled:cursor-not-allowed`}
      style={{ ["--pt-color" as string]: COLORS[pc] }}
    >
      <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[pc] }} />
      <span className="pt-name">{noteNames[pc]}</span>
    </button>
  );

  return (
    <div ref={headingRef} className="scroll-mt-24">
      {phase === "intro" || phase === "loading" || phase === "error" ? (
        <div className={`${card} gp-card--paper`}>
          <p className="gp-title text-xl font-extrabold tracking-tight">{t.howTitle}</p>
          <ol className="gp-body mt-4 space-y-2 text-[15px] leading-relaxed text-[var(--color-text-muted)] list-decimal pl-5">
            {t.how.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="button" onClick={start} disabled={phase === "loading"} className={btn}>
              <span aria-hidden>▶</span>
              {phase === "loading" ? t.loading : t.start}
            </button>
            <span className="text-2xl" aria-hidden>
              🎧
            </span>
          </div>
          {phase === "error" && (
            <p role="alert" className="mt-4 text-sm font-semibold text-[var(--color-primary)]">
              {t.audioError}
            </p>
          )}
        </div>
      ) : null}

      {phase === "playing" && (
        <div className={`${card} gp-card--paper`}>
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]" aria-live="polite">
              {fill(t.progress, { n: index + 1, total: TOTAL })}
            </p>
            <button type="button" onClick={cancel} className="text-xs font-semibold text-[var(--color-text-muted)] underline underline-offset-4">
              {t.cancel}
            </button>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--color-rule)]/40">
            <div
              className="h-full rounded-full bg-[var(--color-secondary)] transition-all"
              style={{ width: `${(index / TOTAL) * 100}%` }}
            />
          </div>
          <p className="gp-title mt-6 text-center text-2xl font-extrabold tracking-tight">{t.question}</p>

          <div className="mx-auto mt-6 max-w-xl">
            {/* Black keys sit between the white ones: 6 slots, offset by half a white key. */}
            <div className="grid grid-cols-6 gap-1.5 sm:gap-2 px-[7.14%]">
              {BLACK.map((pc, i) => (pc === null ? <span key={`gap-${i}`} /> : key(pc, true)))}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-1.5 sm:gap-2">{WHITE.map((pc) => key(pc, false))}</div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={replay} disabled={replayed || locked} className={quiet}>
              ↻ {t.replay}
            </button>
            <button type="button" onClick={() => answer(null)} disabled={locked} className={quiet}>
              {t.skip}
            </button>
          </div>
        </div>
      )}

      {phase === "done" && (
        <div className="space-y-6">
          <div className={`${card} gp-card--yellow gp-tilt-l`}>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">{t.resultTitle}</p>
            <p className="headline mt-3 text-[clamp(3.5rem,14vw,6rem)] leading-none" aria-hidden>
              {exact}
              <span className="text-[0.45em]">/{TOTAL}</span>
            </p>
            <p className="gp-title mt-3 text-[clamp(1.6rem,4.5vw,2.4rem)] font-extrabold leading-tight tracking-tight">
              {t.verdicts[verdict].title}
            </p>
            <ul className="mt-4 space-y-1 text-base font-bold">
              <li>{fill(t.exact, { n: exact, total: TOTAL })}</li>
              <li>{fill(t.near, { n: near, total: TOTAL })}</li>
              {times.length > 0 && <li>{fill(t.time, { s: avg.toFixed(1) })}</li>}
            </ul>
            <p className="gp-body mt-4 text-[15px] leading-relaxed text-[var(--color-text-muted)]">{t.verdicts[verdict].body}</p>
            <p className="mt-3 text-xs text-[var(--color-text-muted)]">{t.chance}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={start} className={quiet}>
                ↻ {t.again}
              </button>
              <button type="button" onClick={share} className={quiet}>
                {copied ? t.copied : t.share}
              </button>
            </div>
          </div>

          <div className={`${card} gp-card--paper`}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
              {rounds.map((r, i) => {
                const ok = r.answer === r.midi % 12;
                return (
                  <div
                    key={i}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-1.5 ${ok ? "border-emerald-500/50 bg-emerald-500/10" : "border-[var(--color-rule)]"}`}
                  >
                    <span className="pt-name font-bold">
                      <span aria-hidden className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: COLORS[r.midi % 12] }} />
                      {noteNames[r.midi % 12]}
                    </span>
                    <span className="pt-name text-[var(--color-text-muted)]">
                      <span className="sr-only">{t.tableAnswer}: </span>
                      {ok ? "✓" : r.answer === null ? t.skipped : noteNames[r.answer]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {cta}
        </div>
      )}

      <p className="mt-3 text-[11px] text-[var(--color-text-muted)]">{t.credit}</p>
    </div>
  );
}
