---
title: Tableau des fréquences des notes de musique en Hz
description: "Tableau interactif et gratuit des fréquences des notes : la fréquence en Hz de chaque note de Do0 à Si8, ton diapason réglable, et un toucher pour l’entendre."
eyebrow: Outil gratuit
lead: Chaque note de Do0 à Si8 avec sa fréquence en Hz. Change l’accord du La4, touche une case pour entendre le son, copie tout le tableau.
---

## Comment lire le tableau

Chaque ligne est l’une des douze notes, chaque colonne une octave. Le nombre dans une case est la fréquence de la note en hertz (Hz), c’est-à-dire en vibrations par seconde. Le tableau utilise la notation scientifique : le Do4 est le do central, et le La4 la note sur laquelle les orchestres s’accordent.

Touche une case pour entendre un son sinusoïdal pur à cette fréquence. Le panneau sous le tableau indique aussi le numéro MIDI, la touche de piano, la longueur d’onde dans l’air et la fréquence un [cent](learn:cents) et un demi-ton plus haut. Tu peux réduire le tableau à l’étendue d’un piano ou le copier dans un tableur.

## La formule derrière les nombres

La musique occidentale utilise le tempérament égal. Une octave double la fréquence, et l’octave est partagée en douze demi-tons égaux. Chaque demi-ton multiplie donc la fréquence par la racine douzième de 2, soit environ 1,05946. En bref, pour n demi-tons au-dessus du La4 :

fréquence = La4 × 2^(n / 12)

C’est pourquoi le La3 vaut 220 Hz, le La4 440 Hz et le La5 880 Hz. Si tu veux jouer avec ces nombres à l’oreille, le [générateur de fréquences](learn:tone-generator) te permet de produire n’importe quelle fréquence.

## L’octave 4 avec La4 = 440 Hz

| Note | Fréquence (Hz) |
|---|---|
| Do4 (do central) | 261,63 |
| Do♯4 | 277,18 |
| Ré4 | 293,66 |
| Ré♯4 | 311,13 |
| Mi4 | 329,63 |
| Fa4 | 349,23 |
| Fa♯4 | 369,99 |
| Sol4 | 392,00 |
| Sol♯4 | 415,30 |
| La4 | 440,00 |
| La♯4 | 466,16 |
| Si4 | 493,88 |

## Ce qui change à 442 Hz ou 432 Hz

Le diapason de concert standard est La4 = 440 Hz. De nombreux orchestres européens accordent un peu plus haut, à 442 Hz, parce qu’un son légèrement plus brillant porte bien. Règle le champ ci-dessus sur 442 et chaque nombre du tableau monte dans la même proportion, d’environ 0,45 pour cent. Certains préfèrent La4 = 432 Hz, qui sonne un peu plus bas. Lis [ce qu’il y a vraiment derrière l’accord à 432 Hz](learn:tuning-432) avant de décider qu’il a quelque chose de spécial. La musique baroque se joue souvent vers 415 Hz, soit à peu près un demi-ton sous le diapason moderne.

## L’étendue d’un piano et celle de tes oreilles

Un piano standard compte 88 touches, du La0 à 27,50 Hz au Do8 à 4186,01 Hz. Les notes des octaves les plus graves s’entendent mal sur de petits haut-parleurs, c’est pourquoi un casque aide.

L’ouïe humaine s’étend à peu près de 20 Hz à 20 kHz. La limite haute baisse avec l’âge, et beaucoup d’adultes n’entendent donc plus la partie la plus aiguë de cette plage.

## Des chiffres aux oreilles

Savoir que le La4 vaut 440 Hz est une chose, le reconnaître sans référence en est une autre. C’est l’oreille absolue, et tu peux voir où tu en es avec le [test d’oreille absolue](learn:pitch-test).

::app
