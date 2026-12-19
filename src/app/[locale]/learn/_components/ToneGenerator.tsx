"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { ToneGeneratorStrings } from "../../_content/tools/tone-generator";

/**
 * Free tone generator / tuning fork. One OscillatorNode through a GainNode,
 * parameters are changed with setTargetAtTime so nothing clicks. Equal
 * temperament from an adjustable A4 reference (415 to 466 Hz).
 */

/** Note colours as in the app (Note.color), C to B. */
const COLORS = ["#ff3b30", "#ff6600", "#ff9500", "#ffcc00", "#ffd60a", "#34c759", "#00cc99", "#32ade6", "#0080ff", "#007aff", "#af52de", "#cc33cc"];
const REF_MIN = 415;
const REF_MAX = 466;
const PRESETS = [440, 442, 432, 415];
const F_MIN = 20;
const F_MAX = 8000;
const OCT_MIN = 1;
const OCT_MAX = 7;
const FORK_MS = 4000;
const WAVES = ["sine", "triangle", "square", "sawtooth"] as const;
type Wave = (typeof WAVES)[number];
/** Loudness compensation per waveform. */
const WAVE_GAIN: Record<Wave, number> = { sine: 1, triangle: 0.8, square: 0.3, sawtooth: 0.35 };
/** Gain at the top of the volume slider. */
const MAX_GAIN = 0.25;
const SLIDER_STEPS = 1000;

const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const noteFreq = (ref: number, midi: number) => ref * Math.pow(2, (midi - 69) / 12);
const sliderToFreq = (v: number) => F_MIN * Math.pow(F_MAX / F_MIN, v / SLIDER_STEPS);
const freqToSlider = (f: number) => Math.round((SLIDER_STEPS * Math.log(f / F_MIN)) / Math.log(F_MAX / F_MIN));

type Props = {
  strings: ToneGeneratorStrings;
  noteNames: string[];
  /** Decimal separator of the page language. */
  decimal?: string;
  cta: ReactNode;
};

export default function ToneGenerator({ strings: t, noteNames, decimal = ".", cta }: Props) {
  const [ref, setRef] = useState(440);
  const [refText, setRefText] = useState<string | null>(null);
  const [pc, setPc] = useState(9);
  const [octave, setOctave] = useState(4);
  /** Set when the user typed or slid a frequency; null while the note picker decides. */
  const [freeFreq, setFreeFreq] = useState<number | null>(null);
  const [freqText, setFreqText] = useState<string | null>(null);
  const [wave, setWave] = useState<Wave>("sine");
  const [volume, setVolume] = useState(0.5);
  const [playing, setPlaying] = useState(false);

  const ctx = useRef<AudioContext | null>(null);
  const osc = useRef<OscillatorNode | null>(null);
  const gain = useRef<GainNode | null>(null);
  const forkTimer = useRef<number | null>(null);
  const stopTimer = useRef<number | null>(null);

  const midi = (octave + 1) * 12 + pc;
  const freq = freeFreq ?? noteFreq(ref, midi);

  // Nearest note and deviation in cents for the current frequency.
  const near = useMemo(() => {
    const exact = 69 + 12 * Math.log2(freq / ref);
    const n = Math.round(exact);
    return { pc: ((n % 12) + 12) % 12, octave: Math.floor(n / 12) - 1, cents: Math.round((exact - n) * 100) };
  }, [freq, ref]);

  const targetGain = volume * MAX_GAIN * WAVE_GAIN[wave];

  const clearTimers = () => {
    if (forkTimer.current !== null) window.clearTimeout(forkTimer.current);
    if (stopTimer.current !== null) window.clearTimeout(stopTimer.current);
    forkTimer.current = null;
    stopTimer.current = null;
  };

  const stop = useCallback((fade = 0.02) => {
    clearTimers();
    const ac = ctx.current;
    const o = osc.current;
    const g = gain.current;
    osc.current = null;
    gain.current = null;
    setPlaying(false);
    if (!ac || !o || !g) return;
    try {
      const now = ac.currentTime;
      g.gain.cancelScheduledValues(now);
      g.gain.setValueAtTime(g.gain.value, now);
      g.gain.linearRampToValueAtTime(0, now + fade);
      o.stop(now + fade + 0.02);
      o.onended = () => {
        o.disconnect();
        g.disconnect();
      };
    } catch {
      /* already stopped */
    }
  }, []);

  /** Starts the oscillator. Must run inside a tap handler (iOS). */
  const start = useCallback(
    (f: number, w: Wave, gainValue: number) => {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx.current ??= new AC();
      const ac = ctx.current;
      void ac.resume();
      if (osc.current) stop(0.01);
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = w;
      o.frequency.value = f;
      const now = ac.currentTime;
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(gainValue, now + 0.02);
      o.connect(g).connect(ac.destination);
      o.start(now);
      osc.current = o;
      gain.current = g;
      setPlaying(true);
    },
    [stop],
  );

  // Smooth live updates while playing.
  useEffect(() => {
    const ac = ctx.current;
    const o = osc.current;
    const g = gain.current;
    if (!playing || !ac || !o || !g) return;
    const now = ac.currentTime;
    o.frequency.setTargetAtTime(freq, now, 0.015);
    if (o.type !== wave) o.type = wave;
    g.gain.setTargetAtTime(targetGain, now, 0.02);
  }, [freq, wave, targetGain, playing]);

  // Silence on unmount and when the tab is hidden.
  useEffect(() => {
    const onHide = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      stop();
      const ac = ctx.current;
      ctx.current = null;
      if (ac) window.setTimeout(() => void ac.close().catch(() => undefined), 100);
    };
  }, [stop]);

  const toggle = () => {
    if (playing) stop();
    else start(freq, wave, targetGain);
  };

  const fork = () => {
    const f = noteFreq(ref, 69);
    setPc(9);
    setOctave(4);
    setFreeFreq(null);
    setFreqText(null);
    clearTimers();
    start(f, wave, targetGain);
    forkTimer.current = window.setTimeout(() => stop(0.4), FORK_MS);
  };

  const pickNote = (n: number) => {
    setPc(n);
    setFreeFreq(null);
    setFreqText(null);
  };
  const stepOctave = (d: number) => {
    setOctave((o) => clamp(o + d, OCT_MIN, OCT_MAX));
    setFreeFreq(null);
    setFreqText(null);
  };
  const setReference = (v: number) => {
    setRef(clamp(v, REF_MIN, REF_MAX));
    setRefText(null);
  };

  const onFreqInput = (v: string) => {
    setFreqText(v);
    const n = parseFloat(v.replace(",", "."));
    if (Number.isFinite(n) && n >= F_MIN && n <= F_MAX) setFreeFreq(n);
  };
  const onRefInput = (v: string) => {
    setRefText(v);
    const n = parseFloat(v.replace(",", "."));
    if (Number.isFinite(n) && n >= REF_MIN && n <= REF_MAX) setRef(n);
  };

  const noteLabel = (p: number, o: number) => `${noteNames[p]}${o}`;
  const centsText = near.cents > 0 ? `+${near.cents}` : String(near.cents);
  const nearestText =
    near.cents === 0
      ? fill(t.inTune, { note: noteLabel(near.pc, near.octave) })
      : fill(t.nearest, { note: noteLabel(near.pc, near.octave), cents: centsText });

  const card = "gp-card rounded-3xl border border-[var(--color-rule)] bg-[var(--color-bg-lift)]/60 p-5 sm:p-8";
  const btn =
    "gp-btn inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-base font-bold text-white hover:bg-[var(--color-primary-bright)] transition disabled:opacity-50";
  const quiet =
    "gp-btn gp-btn--quiet inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-[var(--color-rule)] bg-[var(--color-bg-lift)] px-4 py-2 text-sm font-bold text-[var(--color-text)] hover:bg-[var(--color-surface)] transition disabled:opacity-40";
  const label = "text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]";
  const field =
    "min-h-11 w-full min-w-0 rounded-xl border border-[var(--color-rule)] bg-[var(--color-bg-lift)] px-3 py-2 text-base font-bold text-[var(--color-text)]";
  const wavesLabel: Record<Wave, string> = { sine: t.sine, triangle: t.triangle, square: t.square, sawtooth: t.sawtooth };

  return (
    <div className="space-y-5">
      <div className={`${card} gp-card--paper`}>
        {/* Readout */}
        <div className="text-center" role="group" aria-label={t.readoutLabel}>
          <p className={`pt-name font-extrabold leading-none ${noteNames[near.pc].length > 3 ? "text-[clamp(2.2rem,11vw,4rem)]" : "text-[clamp(3rem,16vw,5.5rem)]"}`} aria-live="off">
            <span style={{ color: COLORS[near.pc] }}>{noteNames[near.pc]}</span>
            <span className="text-[0.55em]">{near.octave}</span>
          </p>
          <p className="gp-title mt-2 text-xl font-extrabold tracking-tight tabular-nums">
            {freq.toFixed(2).replace(".", decimal)} Hz
          </p>
          <p className="mt-1 text-sm font-semibold text-[var(--color-text-muted)] pt-name" aria-live="polite">
            {nearestText}
          </p>
        </div>

        {/* Play / fork */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={toggle} aria-pressed={playing} className={`${btn} min-w-40`}>
            <span aria-hidden>{playing ? "■" : "▶"}</span>
            {playing ? t.stop : t.play}
          </button>
          <button type="button" onClick={fork} title={t.tuningForkHint} className={quiet}>
            <span aria-hidden>𝄞</span>
            {t.tuningFork}
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-[var(--color-text-muted)]">{t.safety}</p>
      </div>

      <div className={`${card} gp-card--paper space-y-6`}>
        {/* Notes + octave */}
        <div>
          <p className={label} id="tg-note">
            {t.noteTitle}
          </p>
          <div role="group" aria-labelledby="tg-note" className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
            {noteNames.map((name, p) => {
              const active = freeFreq === null && p === pc;
              return (
                <button
                  key={p}
                  type="button"
                  aria-pressed={active}
                  onClick={() => pickNote(p)}
                  className="pt-key pt-name flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl border-2 px-1 py-1.5 text-[13px] font-bold leading-tight transition"
                  style={{
                    ["--pt-color" as string]: COLORS[p],
                    borderColor: active ? COLORS[p] : "var(--color-rule)",
                    boxShadow: active ? `0 0 0 2px ${COLORS[p]}55` : undefined,
                  }}
                >
                  <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[p] }} />
                  {name}
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex items-center gap-3">
            <p className={label} id="tg-oct">
              {t.octaveTitle}
            </p>
            <button type="button" className={quiet} onClick={() => stepOctave(-1)} disabled={octave <= OCT_MIN} aria-label={t.octaveDown}>
              −
            </button>
            <span className="min-w-6 text-center text-lg font-extrabold tabular-nums" aria-labelledby="tg-oct" role="status">
              {octave}
            </span>
            <button type="button" className={quiet} onClick={() => stepOctave(1)} disabled={octave >= OCT_MAX} aria-label={t.octaveUp}>
              +
            </button>
          </div>
        </div>

        {/* Reference pitch */}
        <div>
          <label htmlFor="tg-ref" className={label}>
            {t.refTitle}
          </label>
          <div className="mt-3 flex items-center gap-2">
            <button type="button" className={quiet} onClick={() => setReference(ref - 1)} disabled={ref <= REF_MIN} aria-label={t.refDown}>
              −
            </button>
            <input
              id="tg-ref"
              type="number"
              inputMode="decimal"
              min={REF_MIN}
              max={REF_MAX}
              step={1}
              value={refText ?? String(ref)}
              onChange={(e) => onRefInput(e.target.value)}
              onBlur={() => setRefText(null)}
              className={`${field} max-w-28 text-center tabular-nums`}
            />
            <button type="button" className={quiet} onClick={() => setReference(ref + 1)} disabled={ref >= REF_MAX} aria-label={t.refUp}>
              +
            </button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label={t.presets}>
            {PRESETS.map((p) => (
              <button key={p} type="button" aria-pressed={ref === p} onClick={() => setReference(p)} className={`${quiet} ${ref === p ? "!border-[var(--color-primary)]" : ""}`}>
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Free frequency */}
        <div>
          <label htmlFor="tg-freq" className={label}>
            {t.freqTitle}
          </label>
          <input
            id="tg-freq"
            type="number"
            inputMode="decimal"
            min={F_MIN}
            max={F_MAX}
            step="any"
            value={freqText ?? String(Math.round(freq * 100) / 100)}
            onChange={(e) => onFreqInput(e.target.value)}
            onBlur={() => setFreqText(null)}
            className={`${field} mt-3 max-w-40 tabular-nums`}
          />
          <input
            type="range"
            aria-label={t.freqSlider}
            min={0}
            max={SLIDER_STEPS}
            step={1}
            value={clamp(freqToSlider(freq), 0, SLIDER_STEPS)}
            onChange={(e) => {
              setFreeFreq(Math.round(sliderToFreq(Number(e.target.value)) * 100) / 100);
              setFreqText(null);
            }}
            className="mt-4 block h-11 w-full accent-[var(--color-primary)]"
          />
        </div>

        {/* Waveform */}
        <div>
          <p className={label} id="tg-wave">
            {t.waveTitle}
          </p>
          <div role="group" aria-labelledby="tg-wave" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {WAVES.map((w) => (
              <button key={w} type="button" aria-pressed={wave === w} onClick={() => setWave(w)} className={`${quiet} ${wave === w ? "!border-[var(--color-primary)] !bg-[var(--color-surface)]" : ""}`}>
                {wavesLabel[w]}
              </button>
            ))}
          </div>
        </div>

        {/* Volume */}
        <div>
          <label htmlFor="tg-vol" className={label}>
            {t.volume}
          </label>
          <input
            id="tg-vol"
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="mt-2 block h-11 w-full accent-[var(--color-primary)]"
          />
        </div>
      </div>

      {cta}
    </div>
  );
}
