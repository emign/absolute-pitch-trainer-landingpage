---
title: What is a cent in music? Cents, semitones and tuning explained
description: A cent in music is one hundredth of a semitone, so an octave has 1200 cents. Here is the formula, a table in hertz, and how few cents people can really hear.
eyebrow: Basics
lead: A cent is one hundredth of an equal-tempered semitone. There are 100 cents between two neighbouring piano keys and 1200 in an octave. Musicians use cents to say exactly how far a note is from where it should be.
---

## The definition

A cent is a unit for the **distance between two pitches**. It is defined so that:

- one octave has **1200 cents**,
- one semitone in equal temperament (from one piano key to the next) has **100 cents**.

The unit goes back to the English scholar Alexander Ellis, who introduced it in the 1880s. His 1885 paper on the scales of different musical cultures gives every interval in cents, which made tunings from around the world comparable for the first time (Ellis, 1885).

Cents are **logarithmic**. A cent is not a fixed number of hertz, it is a fixed ratio: going up one cent multiplies the frequency by about 1.00058. That matches how you hear. An octave always sounds like "the same step", although it is 220 Hz wide from A3 to A4 and 440 Hz wide from A4 to A5. In cents, both are 1200.

## The formula

To get the distance in cents between two frequencies f1 and f2:

**cents = 1200 × log2(f2 / f1)**

Two worked examples:

- **440 Hz and 442 Hz.** 442 / 440 = 1.004545. The base-2 logarithm of that is 0.006543. Times 1200 gives **7.85 cents**. An orchestra that tunes to 442 is about 8 cents above standard pitch.
- **440 Hz and 432 Hz.** 432 / 440 = 0.981818. The logarithm is −0.026472. Times 1200 gives **−31.77 cents**. So A = 432 Hz is a little less than a third of a semitone lower. We look at that tuning in [432 Hz vs 440 Hz](learn:tuning-432).

To go the other way, from cents to hertz: f2 = f1 × 2^(cents / 1200).

## What a few cents are in hertz

At A4 = 440 Hz, going **up** by a number of cents gives:

| Cents above A4 | Frequency | Difference | Beats per second against 440 Hz |
|---|---|---|---|
| 1 | 440.25 Hz | 0.25 Hz | 1 beat every 4 seconds |
| 5 | 441.27 Hz | 1.27 Hz | about 1.3 |
| 10 | 442.55 Hz | 2.55 Hz | about 2.5 |
| 20 | 445.11 Hz | 5.11 Hz | about 5 |
| 50 | 452.89 Hz | 12.89 Hz | about 13 |
| 100 | 466.16 Hz | 26.16 Hz | the next note, A♯4 |

Because cents are ratios, the same number of cents is fewer hertz for low notes and more for high notes. Ten cents is about 1.3 Hz at A3 and about 5.1 Hz at A5. You can look up every note in our [note frequency chart](learn:note-frequencies).

## How small a difference can you hear?

There is no single number. The smallest pitch difference a person can detect (the "just-noticeable difference") depends on how you test it.

**Two tones, one after the other.** Under very good conditions, practised listeners are remarkably precise. In one classic experiment, three trained listeners could tell 200-millisecond tones near 1000 Hz apart when they differed by 1.8 Hz on average (Moore, 1974, as summarised by Mathias et al., 2010). That is about **3 cents**.

Conditions matter a lot, though. An analysis of 12 studies with 77 listeners found that the threshold gets larger when tones are shorter or quieter, and that it rises steeply, measured in hertz, above roughly 1000 to 2000 Hz (Micheyl et al., 2012).

**Training matters too.** In a study with 30 classical musicians and 30 non-musicians, the non-musicians needed differences more than six times larger than the musicians at first. With practice they caught up: a second group of non-musicians reached the musicians' level after four to eight hours of training on the task (Micheyl et al., 2006).

**Untrained ears can be far off.** When the starting pitch jumped around randomly from trial to trial, two listeners in one study needed well over 100 cents, more than a semitone, to detect a change (Mathias et al., 2010).

**Two tones at the same time.** This is a different situation. Two close tones sounding together produce **beats**: the volume swells and fades at a rate equal to the difference in hertz. 440 Hz and 441 Hz (3.9 cents apart) beat once per second. Counting beats lets tuners match strings far more precisely than anyone can by comparing two notes from memory.

::game

## Equal temperament is "out of tune" on purpose

The purest-sounding intervals have simple frequency ratios: 3:2 for a perfect fifth, 5:4 for a major third. This is called just intonation. Equal temperament divides the octave into twelve identical steps instead, so that every key sounds the same. The price is a small, known error in every interval except the octave:

| Interval | Just ratio | Just size | Equal temperament | Difference |
|---|---|---|---|---|
| Perfect fifth | 3:2 | 701.96 cents | 700 cents | 1.96 cents flat |
| Perfect fourth | 4:3 | 498.04 cents | 500 cents | 1.96 cents sharp |
| Major third | 5:4 | 386.31 cents | 400 cents | 13.69 cents sharp |
| Minor third | 6:5 | 315.64 cents | 300 cents | 15.64 cents flat |

So every major third on a piano is almost 14 cents wider than a pure one, and nobody leaves the concert hall over it. Choirs and string quartets often narrow their thirds towards the pure size without thinking about it. This is the best argument against treating a tuner's zero as the only truth.

## What a tuner shows

An electronic tuner measures the frequency you play, finds the nearest note in equal temperament, and shows your distance from it in cents. The scale usually runs from −50 to +50, because 50 cents is exactly halfway to the next note. Minus means flat (too low), plus means sharp (too high).

Most tuners also let you change the reference from A4 = 440 Hz to 442, 432 or another value. That shifts every note by the same number of cents. You can try this with our [online tone generator](learn:tone-generator), where A4 is adjustable.

## What counts as "in tune"?

These are rules of thumb from practice, not research results:

- **Within about 5 cents:** in tune for almost every musical purpose. On long notes in unison you may still hear a slow beat.
- **10 to 20 cents:** experienced players notice it on sustained notes and chords. Remember that equal-tempered thirds live in this range and are accepted every day.
- **Around 30 cents and more:** clearly sour for most listeners when heard against a correct note.
- **50 cents:** a quarter tone, halfway between two notes.

Context changes everything. A fast melody hides errors that a held chord exposes. And naming a note is a different skill from tuning one: for note naming you only need to land in the right 100-cent slot. More on the two skills in [Perfect pitch vs. relative pitch](learn:absolute-vs-relative).

## Where Absolute Pitch Trainer comes in

The app trains you to name notes, and it is not a tuner. But it has one mode built around cents: the **Pitch Slider**. In Free Play you slide your finger to play any pitch and watch the note, the cents and the hertz change live. That part is free. The Test (Premium) hides the read-out, asks you to find a tone on the slider and scores you in cents.

::app

## Sources

1. Ellis, A. J. (1885). On the musical scales of various nations. *Journal of the Society of Arts, 33*(1688), 485–527. [Scan at IMSLP](https://imslp.org/wiki/On_the_Musical_Scales_of_Various_Nations_(Ellis,_Alexander_John))
2. Mathias, S. R., Micheyl, C., & Bailey, P. J. (2010). Stimulus uncertainty and insensitivity to pitch-change direction. *Journal of the Acoustical Society of America, 127*(5), 3026–3037. [doi:10.1121/1.3365252](https://doi.org/10.1121/1.3365252)
3. Micheyl, C., Delhommeau, K., Perrot, X., & Oxenham, A. J. (2006). Influence of musical and psychoacoustical training on pitch discrimination. *Hearing Research, 219*(1–2), 36–47. [doi:10.1016/j.heares.2006.05.004](https://doi.org/10.1016/j.heares.2006.05.004)
4. Micheyl, C., Xiao, L., & Oxenham, A. J. (2012). Characterizing the dependence of pure-tone frequency difference limens on frequency, duration, and level. *Hearing Research, 292*(1–2), 1–13. [doi:10.1016/j.heares.2012.07.004](https://doi.org/10.1016/j.heares.2012.07.004)
5. Moore, B. C. J. (1974). Relation between the critical bandwidth and the frequency-difference limen. *Journal of the Acoustical Society of America, 55*(2), 359. [doi:10.1121/1.1914512](https://doi.org/10.1121/1.1914512)
