---
title: "Note frequency chart: frequencies of musical notes in Hz"
description: Free interactive note frequency chart. See the frequency in Hz of every musical note from C0 to B8, set your own concert pitch and tap any note to hear it.
eyebrow: Free tool
lead: Every note from C0 to B8 with its frequency in Hz. Change the tuning of A4, tap a cell to hear the tone, copy the whole table.
---

## How to read the chart

Each row is one of the twelve notes, each column an octave. The number in a cell is the frequency of that note in hertz (Hz), meaning vibrations per second. The chart uses scientific pitch notation: C4 is middle C, and A4 is the note orchestras tune to.

Tap any cell to hear a plain sine tone of that frequency. The panel below the table also shows the MIDI number, the piano key, the wavelength in air and the frequency one [cent](learn:cents) and one semitone higher. You can switch the table to the range of a piano or copy it into a spreadsheet.

## The formula behind the numbers

Western music uses equal temperament. An octave doubles the frequency, and the octave is split into twelve equal semitones. So each semitone multiplies the frequency by the twelfth root of 2, which is about 1.05946. In short, with n semitones above A4:

frequency = A4 × 2^(n / 12)

That is why A3 is 220 Hz, A4 is 440 Hz and A5 is 880 Hz. If you want to play with these numbers by ear, the [tone generator](learn:tone-generator) lets you produce any frequency.

## Octave 4 at A4 = 440 Hz

| Note | Frequency (Hz) |
|---|---|
| C4 (middle C) | 261.63 |
| C♯4 | 277.18 |
| D4 | 293.66 |
| D♯4 | 311.13 |
| E4 | 329.63 |
| F4 | 349.23 |
| F♯4 | 369.99 |
| G4 | 392.00 |
| G♯4 | 415.30 |
| A4 | 440.00 |
| A♯4 | 466.16 |
| B4 | 493.88 |

## What changes at 442 Hz or 432 Hz

The standard concert pitch is A4 = 440 Hz. Many European orchestras tune a little higher, to 442 Hz, because a slightly brighter sound carries well. Set the field above to 442 and every number in the chart shifts up by the same proportion, about 0.45 percent. Some people prefer A4 = 432 Hz, which sounds slightly lower. Read [what is really behind 432 Hz tuning](learn:tuning-432) before you decide that it is special. Baroque music is often played at about 415 Hz, roughly a semitone below modern pitch.

## The range of a piano and of your ears

A standard piano has 88 keys, from A0 at 27.50 Hz to C8 at 4186.01 Hz. Notes in the lowest octaves are hard to hear on small speakers, which is why headphones help.

Human hearing reaches roughly from 20 Hz to 20 kHz. The upper limit falls with age, so many adults no longer hear the highest part of that range.

## From numbers to ears

Knowing that A4 is 440 Hz is one thing, recognising it without a reference is another. That is absolute pitch, and you can check where you stand with the [perfect pitch test](learn:pitch-test).

::app
