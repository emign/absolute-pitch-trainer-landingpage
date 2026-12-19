"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { FrequencyChartStrings } from "../../_content/tools/note-frequencies";

/**
 * Note frequency chart: 12 notes x octaves 0 to 8, recalculated for any
 * concert pitch (equal temperament, MIDI 12 = C0), every cell plays a sine
 * tone for about 1.2 s.
 */

/** Note colours as in the app (Note.color), C to B. */
const COLORS = ["#ff3b30", "#ff6600", "#ff9500", "#ffcc00", "#ffd60a", "#34c759", "#00cc99", "#32ade6", "#0080ff", "#007aff", "#af52de", "#cc33cc"];
const OCTAVES = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const PRESETS = [440, 442, 432, 415];
const REF_MIN = 415;
const REF_MAX = 466;
const SPEED_OF_SOUND = 343;
const PIANO_LOW = 21; // A0
const PIANO_HIGH = 108; // C8

const midiOf = (pc: number, octave: number) => 12 * (octave + 1) + pc;
const freqOf = (midi: number, ref: number) => ref * Math.pow(2, (midi - 69) / 12);
const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
const shortName = (name: string) => name.split("/")[0];

type Voice = { osc: OscillatorNode; gain: GainNode };
type Props = { strings: FrequencyChartStrings; noteNames: string[]; cta: ReactNode };

export default function FrequencyChart({ strings: t, noteNames, cta }: Props) {
  const [ref, setRef] = useState(440);
  const [draft, setDraft] = useState<string | null>(null);
  const [pianoOnly, setPianoOnly] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const ctx = useRef<AudioContext | null>(null);
  const voice = useRef<Voice | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const num = (f: number, digits?: number) => {
    const d = digits ?? (f >= 1000 ? 1 : 2);
    return f.toFixed(d).replace(".", t.decimal);
  };

  const stopVoice = () => {
    window.clearTimeout(timer.current);
    const v = voice.current;
    voice.current = null;
    const ac = ctx.current;
    if (!v || !ac) return;
    try {
      v.gain.gain.cancelScheduledValues(ac.currentTime);
      v.gain.gain.setValueAtTime(v.gain.gain.value, ac.currentTime);
      v.gain.gain.linearRampToValueAtTime(0, ac.currentTime + 0.03);
      v.osc.stop(ac.currentTime + 0.05);
    } catch {
      /* already stopped */
    }
  };

  const play = (freq: number) => {
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx.current ??= new AC();
      const ac = ctx.current;
      void ac.resume();
      stopVoice();
      const now = ac.currentTime + 0.02;
      const osc = ac.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      const gain = ac.createGain();
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.3, now + 0.02);
      gain.gain.setValueAtTime(0.3, now + 0.9);
      gain.gain.linearRampToValueAtTime(0, now + 1.2);
      osc.connect(gain).connect(ac.destination);
      osc.start(now);
      osc.stop(now + 1.25);
      voice.current = { osc, gain };
    } catch (e) {
      console.warn(e);
    }
  };

  useEffect(
    () => () => {
      stopVoice();
      window.setTimeout(() => void ctx.current?.close().catch(() => {}), 100);
    },
    [],
  );

  const tap = (midi: number) => {
    setSelected(midi);
    play(freqOf(midi, ref));
  };

  const setRefClamped = (v: number) => setRef(Math.min(REF_MAX, Math.max(REF_MIN, Math.round(v))));

  const commitDraft = (text: string) => {
    const v = parseFloat(text.replace(",", "."));
    if (Number.isFinite(v)) setRefClamped(v);
    setDraft(null);
  };

  const inRange = (midi: number) => !pianoOnly || (midi >= PIANO_LOW && midi <= PIANO_HIGH);

  const copy = async () => {
    const lines = [["", ...OCTAVES.map(String)].join("\t")];
    noteNames.forEach((name, pc) => {
      lines.push([name, ...OCTAVES.map((o) => (inRange(midiOf(pc, o)) ? num(freqOf(midiOf(pc, o), ref)) : ""))].join("\t"));
    });
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard not available */
    }
  };

  const card = "gp-card gp-card--paper rounded-3xl border border-[var(--color-rule)] bg-[var(--color-bg-lift)]/60 p-5 sm:p-8";
  const quiet =
    "gp-btn gp-btn--quiet inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[var(--color-rule)] bg-[var(--color-bg-lift)] px-4 py-2 text-sm font-bold text-[var(--color-text)] hover:bg-[var(--color-surface)] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]";
  const pressed = "!bg-[var(--color-primary)] !text-white !border-transparent";

  // detail panel
  const sel = selected;
  const selPc = sel === null ? 0 : sel % 12;
  const selOct = sel === null ? 0 : Math.floor(sel / 12) - 1;
  const selF = sel === null ? 0 : freqOf(sel, ref);
  const selKey = sel === null ? null : sel - 20;
  const wave = sel === null ? "" : SPEED_OF_SOUND / selF >= 1 ? `${num(SPEED_OF_SOUND / selF, 2)} m` : `${num((SPEED_OF_SOUND / selF) * 100, 1)} cm`;
  const centF = selF * Math.pow(2, 1 / 1200);
  const semiF = selF * Math.pow(2, 1 / 12);

  return (
    <div className="min-w-0 space-y-6">
      <div className={card}>
        <p className="gp-title text-xl font-extrabold tracking-tight">{t.refTitle}</p>
        <div className="mt-4 flex flex-wrap items-end gap-x-6 gap-y-4">
          <div>
            <label htmlFor="fc-ref" className="block text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
              {t.refLabel}
            </label>
            <div className="mt-2 flex items-center gap-2">
              <button type="button" className={`${quiet} w-10 !px-0`} aria-label={t.refMinus} onClick={() => setRefClamped(ref - 1)} disabled={ref <= REF_MIN}>
                −
              </button>
              <input
                id="fc-ref"
                type="number"
                inputMode="numeric"
                min={REF_MIN}
                max={REF_MAX}
                step={1}
                value={draft ?? String(ref)}
                onChange={(e) => {
                  setDraft(e.target.value);
                  const v = parseFloat(e.target.value);
                  if (Number.isFinite(v) && v >= REF_MIN && v <= REF_MAX) setRef(Math.round(v));
                }}
                onBlur={(e) => commitDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") commitDraft(e.currentTarget.value);
                }}
                className="h-10 w-24 rounded-xl border border-[var(--color-rule)] bg-[var(--color-bg-lift)] px-3 text-center text-base font-bold text-[var(--color-text)] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
              />
              <button type="button" className={`${quiet} w-10 !px-0`} aria-label={t.refPlus} onClick={() => setRefClamped(ref + 1)} disabled={ref >= REF_MAX}>
                +
              </button>
            </div>
          </div>
          <div role="group" aria-label={t.presetsLabel}>
            <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">{t.presetsLabel}</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button key={p} type="button" aria-pressed={ref === p} onClick={() => setRef(p)} className={`${quiet} tabular-nums ${ref === p ? pressed : ""}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div role="group" aria-label={t.rangeLabel}>
            <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">{t.rangeLabel}</span>
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" aria-pressed={!pianoOnly} onClick={() => setPianoOnly(false)} className={`${quiet} ${!pianoOnly ? pressed : ""}`}>
                {t.rangeAll}
              </button>
              <button type="button" aria-pressed={pianoOnly} onClick={() => setPianoOnly(true)} className={`${quiet} ${pianoOnly ? pressed : ""}`}>
                {t.rangePiano}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={card}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="gp-title text-xl font-extrabold tracking-tight">A4 = {num(ref, 0)} Hz</p>
          <button type="button" onClick={copy} className={quiet} aria-live="polite">
            {copied ? t.copied : t.copy}
          </button>
        </div>
        <div className="mt-4 max-w-full overflow-x-auto rounded-xl border border-[var(--color-rule)]" tabIndex={-1}>
          <table className="w-full min-w-[37rem] border-collapse text-sm tabular-nums" aria-label={t.tableLabel}>
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 border-b border-r border-[var(--color-rule)] bg-[var(--color-bg-lift)] px-3 py-2 text-left text-xs font-extrabold">
                  {t.noteHeader}
                </th>
                {OCTAVES.map((o) => (
                  <th key={o} scope="col" className="border-b border-[var(--color-rule)] bg-[var(--color-bg-lift)] px-2 py-2 text-right text-xs font-extrabold">
                    <span className="sr-only">{t.octaveHeader} </span>
                    {o}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {noteNames.map((name, pc) => (
                <tr key={pc}>
                  <th scope="row" className="sticky left-0 z-10 whitespace-nowrap border-b border-r border-[var(--color-rule)] bg-[var(--color-bg-lift)] px-3 py-1 text-left text-sm font-bold">
                    <span aria-hidden className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: COLORS[pc] }} />
                    <span className="pt-name">{name}</span>
                  </th>
                  {OCTAVES.map((o) => {
                    const midi = midiOf(pc, o);
                    const f = freqOf(midi, ref);
                    const active = inRange(midi);
                    const isA4 = midi === 69;
                    const isC4 = midi === 60;
                    return (
                      <td key={o} className="border-b border-[var(--color-rule)] p-0">
                        <button
                          type="button"
                          onClick={() => tap(midi)}
                          aria-label={fill(t.playAria, { note: `${shortName(name)}${o}`, freq: num(f) })}
                          aria-pressed={selected === midi}
                          className={`block min-h-10 w-full px-2 py-1.5 text-right transition hover:bg-[var(--color-surface)] focus-visible:relative focus-visible:z-20 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-primary)] ${active ? "" : "opacity-30"} ${selected === midi ? "bg-[var(--color-surface)] font-extrabold" : ""} ${isA4 ? "outline-2 -outline-offset-2 outline-[#ff9500] font-extrabold" : ""} ${isC4 ? "outline-2 -outline-offset-2 outline-[#007aff] font-extrabold" : ""}`}
                        >
                          {num(f)}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-muted)]">{t.tableNote}</p>
        <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">{t.lowHint}</p>
      </div>

      <div className={card} aria-live="polite">
        <p className="gp-title text-xl font-extrabold tracking-tight">{t.detailTitle}</p>
        {sel === null ? (
          <p className="mt-3 text-[15px] text-[var(--color-text-muted)]">{t.detailEmpty}</p>
        ) : (
          <dl className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
            {[
              [t.fNote, `${shortName(noteNames[selPc])}${selOct}`],
              [t.fFreq, `${num(selF, 3)} Hz`],
              [t.fMidi, String(sel)],
              [t.fKey, selKey !== null && selKey >= 1 && selKey <= 88 ? String(selKey) : "–"],
              [t.fWave, wave],
              [t.fCent, `${num(centF, 3)} Hz`],
              [t.fSemi, `${num(semiF, 3)} Hz`],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 border-b border-[var(--color-rule)] py-1.5">
                <dt className="text-[var(--color-text-muted)]">{k}</dt>
                <dd className="pt-name text-right font-bold tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {cta}
    </div>
  );
}
