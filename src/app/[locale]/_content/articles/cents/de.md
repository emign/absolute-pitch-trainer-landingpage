---
title: Was ist ein Cent in der Musik? Cent, Halbton und Stimmung erklärt
description: Ein Cent in der Musik ist ein Hundertstel Halbton, eine Oktave hat also 1200 Cent. Hier die Formel, eine Tabelle in Hertz und wie wenige Cent man wirklich hört.
eyebrow: Grundlagen
lead: Ein Cent ist ein Hundertstel eines gleichstufigen Halbtons. Zwischen zwei benachbarten Klaviertasten liegen 100 Cent, in einer Oktave 1200. Musiker nutzen Cent, um genau zu sagen, wie weit ein Ton von seinem Sollwert entfernt ist.
---

## Die Definition

Ein Cent ist eine Einheit für den **Abstand zwischen zwei Tonhöhen**. Sie ist so festgelegt, dass:

- eine Oktave **1200 Cent** hat,
- ein Halbton in der gleichstufigen Stimmung (von einer Klaviertaste zur nächsten) **100 Cent** hat.

Die Einheit geht auf den englischen Gelehrten Alexander Ellis zurück, der sie in den 1880er-Jahren einführte. Seine Arbeit von 1885 über die Tonleitern verschiedener Musikkulturen gibt jedes Intervall in Cent an, wodurch Stimmungen aus aller Welt erstmals vergleichbar wurden (Ellis, 1885).

Cent sind **logarithmisch**. Ein Cent ist keine feste Zahl von Hertz, sondern ein festes Verhältnis: Ein Cent höher multipliziert die Frequenz mit etwa 1,00058. Das passt dazu, wie du hörst. Eine Oktave klingt immer wie „derselbe Schritt“, obwohl sie von A3 zu A4 220 Hz breit ist und von A4 zu A5 440 Hz. In Cent sind es beide Male 1200.

## Die Formel

So erhältst du den Abstand in Cent zwischen zwei Frequenzen f1 und f2:

**Cent = 1200 × log2(f2 / f1)**

Zwei durchgerechnete Beispiele:

- **440 Hz und 442 Hz.** 442 / 440 = 1,004545. Der Logarithmus zur Basis 2 davon ist 0,006543. Mal 1200 ergibt **7,85 Cent**. Ein Orchester, das auf 442 stimmt, liegt etwa 8 Cent über dem Standard.
- **440 Hz und 432 Hz.** 432 / 440 = 0,981818. Der Logarithmus ist −0,026472. Mal 1200 ergibt **−31,77 Cent**. A = 432 Hz liegt also etwas weniger als ein Drittel Halbton tiefer. Diese Stimmung betrachten wir in [432 Hz oder 440 Hz](learn:tuning-432).

In die andere Richtung, von Cent zu Hertz: f2 = f1 × 2^(Cent / 1200).

## Was ein paar Cent in Hertz sind

Bei A4 = 440 Hz ergibt eine Erhöhung um eine bestimmte Zahl Cent:

| Cent über A4 | Frequenz | Unterschied | Schwebungen pro Sekunde gegen 440 Hz |
|---|---|---|---|
| 1 | 440,25 Hz | 0,25 Hz | 1 Schwebung alle 4 Sekunden |
| 5 | 441,27 Hz | 1,27 Hz | etwa 1,3 |
| 10 | 442,55 Hz | 2,55 Hz | etwa 2,5 |
| 20 | 445,11 Hz | 5,11 Hz | etwa 5 |
| 50 | 452,89 Hz | 12,89 Hz | etwa 13 |
| 100 | 466,16 Hz | 26,16 Hz | der nächste Ton, A♯4 |

Weil Cent Verhältnisse sind, entspricht dieselbe Zahl Cent bei tiefen Tönen weniger Hertz und bei hohen mehr. Zehn Cent sind bei A3 etwa 1,3 Hz und bei A5 etwa 5,1 Hz. Jeden Ton kannst du in unserer [Frequenztabelle der Töne](learn:note-frequencies) nachschlagen.

## Wie kleine Unterschiede kannst du hören?

Eine einzelne Zahl gibt es nicht. Der kleinste Tonhöhenunterschied, den ein Mensch wahrnehmen kann (die „Unterschiedsschwelle“), hängt davon ab, wie man testet.

**Zwei Töne nacheinander.** Unter sehr guten Bedingungen sind geübte Hörer erstaunlich genau. In einem klassischen Experiment konnten drei trainierte Hörer 200 Millisekunden lange Töne nahe 1000 Hz unterscheiden, wenn sie sich im Mittel um 1,8 Hz unterschieden (Moore, 1974, zusammengefasst von Mathias et al., 2010). Das sind etwa **3 Cent**.

Die Bedingungen spielen aber eine große Rolle. Eine Analyse von 12 Studien mit 77 Hörern fand, dass die Schwelle größer wird, wenn Töne kürzer oder leiser sind, und dass sie, in Hertz gemessen, oberhalb von etwa 1000 bis 2000 Hz steil ansteigt (Micheyl et al., 2012).

**Auch Training zählt.** In einer Studie mit 30 klassischen Musikern und 30 Nichtmusikern brauchten die Nichtmusiker anfangs mehr als sechsmal größere Unterschiede als die Musiker. Mit Übung holten sie auf: Eine zweite Gruppe von Nichtmusikern erreichte nach vier bis acht Stunden Training an der Aufgabe das Niveau der Musiker (Micheyl et al., 2006).

**Ungeübte Ohren können weit danebenliegen.** Wenn die Starttonhöhe von Durchgang zu Durchgang zufällig sprang, brauchten zwei Hörer in einer Studie weit über 100 Cent, mehr als einen Halbton, um eine Veränderung zu bemerken (Mathias et al., 2010).

**Zwei Töne gleichzeitig.** Das ist eine andere Situation. Zwei nahe Töne, die zusammen erklingen, erzeugen **Schwebungen**: Die Lautstärke schwillt an und ab, und zwar so oft pro Sekunde, wie der Unterschied in Hertz beträgt. 440 Hz und 441 Hz (3,9 Cent auseinander) schweben einmal pro Sekunde. Wer Schwebungen zählt, kann Saiten viel genauer aufeinander abstimmen, als es jemand beim Vergleichen zweier Töne aus dem Gedächtnis kann.

::game

## Die gleichstufige Stimmung ist mit Absicht „unrein“

Die reinsten Intervalle haben einfache Frequenzverhältnisse: 3:2 für eine reine Quinte, 5:4 für eine große Terz. Das nennt man reine Stimmung. Die gleichstufige Stimmung teilt die Oktave stattdessen in zwölf identische Schritte, damit jede Tonart gleich klingt. Der Preis ist ein kleiner, bekannter Fehler in jedem Intervall außer der Oktave:

| Intervall | Reines Verhältnis | Reine Größe | Gleichstufige Stimmung | Unterschied |
|---|---|---|---|---|
| Reine Quinte | 3:2 | 701,96 Cent | 700 Cent | 1,96 Cent zu tief |
| Reine Quarte | 4:3 | 498,04 Cent | 500 Cent | 1,96 Cent zu hoch |
| Große Terz | 5:4 | 386,31 Cent | 400 Cent | 13,69 Cent zu hoch |
| Kleine Terz | 6:5 | 315,64 Cent | 300 Cent | 15,64 Cent zu tief |

Jede große Terz auf einem Klavier ist also fast 14 Cent weiter als eine reine, und deswegen verlässt niemand den Konzertsaal. Chöre und Streichquartette verengen ihre Terzen oft unbewusst zur reinen Größe hin. Das ist das beste Argument dagegen, die Null eines Stimmgeräts als einzige Wahrheit zu nehmen.

## Was ein Stimmgerät anzeigt

Ein elektronisches Stimmgerät misst die Frequenz, die du spielst, findet den nächsten Ton der gleichstufigen Stimmung und zeigt dir deinen Abstand davon in Cent. Die Skala geht meist von −50 bis +50, denn 50 Cent sind genau die Hälfte bis zum nächsten Ton. Minus heißt zu tief, plus zu hoch.

Die meisten Stimmgeräte lassen dich außerdem den Kammerton von A4 = 440 Hz auf 442, 432 oder einen anderen Wert ändern. Das verschiebt jeden Ton um dieselbe Zahl Cent. Du kannst das mit unserem [Tongenerator online](learn:tone-generator) ausprobieren, wo sich A4 einstellen lässt.

## Was gilt als „gestimmt“?

Das sind Faustregeln aus der Praxis, keine Forschungsergebnisse:

- **Innerhalb von etwa 5 Cent:** für fast jeden musikalischen Zweck gestimmt. Bei langen Tönen im Einklang hörst du vielleicht noch eine langsame Schwebung.
- **10 bis 20 Cent:** Erfahrene Spieler bemerken es bei gehaltenen Tönen und Akkorden. Bedenke, dass gleichstufige Terzen in diesem Bereich liegen und täglich akzeptiert werden.
- **Ab etwa 30 Cent:** für die meisten Hörer deutlich schief, wenn man es gegen einen richtigen Ton hört.
- **50 Cent:** ein Viertelton, genau zwischen zwei Tönen.

Der Zusammenhang verändert alles. Eine schnelle Melodie verbirgt Fehler, die ein gehaltener Akkord aufdeckt. Und einen Ton zu benennen ist eine andere Fähigkeit als einen zu stimmen: Zum Benennen musst du nur im richtigen 100-Cent-Fach landen. Mehr zu den beiden Fähigkeiten in [Absolutes vs. relatives Gehör](learn:absolute-vs-relative).

## Wo Absolute Pitch Trainer ins Spiel kommt

Die App trainiert dich im Benennen von Tönen und ist kein Stimmgerät. Aber sie hat einen Modus, der um Cent gebaut ist: den **Ton-Slider**. Im Freien Spiel schiebst du den Finger, um jede beliebige Tonhöhe zu spielen, und siehst Ton, Cent und Hertz live sich ändern. Dieser Teil ist kostenlos. Der Test (Premium) blendet die Anzeige aus, lässt dich einen Ton auf dem Slider finden und bewertet dich in Cent.

::app

## Quellen

1. Ellis, A. J. (1885). On the musical scales of various nations. *Journal of the Society of Arts, 33*(1688), 485–527. [Scan at IMSLP](https://imslp.org/wiki/On_the_Musical_Scales_of_Various_Nations_(Ellis,_Alexander_John))
2. Mathias, S. R., Micheyl, C., & Bailey, P. J. (2010). Stimulus uncertainty and insensitivity to pitch-change direction. *Journal of the Acoustical Society of America, 127*(5), 3026–3037. [doi:10.1121/1.3365252](https://doi.org/10.1121/1.3365252)
3. Micheyl, C., Delhommeau, K., Perrot, X., & Oxenham, A. J. (2006). Influence of musical and psychoacoustical training on pitch discrimination. *Hearing Research, 219*(1–2), 36–47. [doi:10.1016/j.heares.2006.05.004](https://doi.org/10.1016/j.heares.2006.05.004)
4. Micheyl, C., Xiao, L., & Oxenham, A. J. (2012). Characterizing the dependence of pure-tone frequency difference limens on frequency, duration, and level. *Hearing Research, 292*(1–2), 1–13. [doi:10.1016/j.heares.2012.07.004](https://doi.org/10.1016/j.heares.2012.07.004)
5. Moore, B. C. J. (1974). Relation between the critical bandwidth and the frequency-difference limen. *Journal of the Acoustical Society of America, 55*(2), 359. [doi:10.1121/1.1914512](https://doi.org/10.1121/1.1914512)
