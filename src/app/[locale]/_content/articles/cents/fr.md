---
title: Qu’est-ce qu’un cent en musique ? Cents et demi-tons
description: "Un cent en musique vaut un centième de demi-ton : une octave compte 1200 cents. Voici la formule, un tableau en hertz et ce que l’oreille perçoit vraiment."
eyebrow: Bases
lead: Un cent est un centième de demi-ton en tempérament égal. Il y a 100 cents entre deux touches voisines du piano et 1200 dans une octave. Les musiciens utilisent les cents pour dire avec précision à quelle distance une note se trouve de l’endroit où elle devrait être.
---

## La définition

Un cent est une unité qui mesure la **distance entre deux hauteurs**. Il est défini de sorte que :

- une octave compte **1200 cents**,
- un demi-ton en tempérament égal (d’une touche de piano à la suivante) compte **100 cents**.

L’unité remonte au savant anglais Alexander Ellis, qui l’a introduite dans les années 1880. Son article de 1885 sur les gammes des différentes cultures musicales donne chaque intervalle en cents, ce qui a permis pour la première fois de comparer des accords du monde entier (Ellis, 1885).

Les cents sont **logarithmiques**. Un cent n’est pas un nombre fixe de hertz mais un rapport fixe : monter d’un cent multiplie la fréquence par environ 1,00058. Cela correspond à la façon dont on entend. Une octave sonne toujours comme « le même pas », bien qu’elle mesure 220 Hz du La3 au La4 et 440 Hz du La4 au La5. En cents, les deux font 1200.

## La formule

Pour obtenir la distance en cents entre deux fréquences f1 et f2 :

**cents = 1200 × log2(f2 / f1)**

Deux exemples calculés :

- **440 Hz et 442 Hz.** 442 / 440 = 1,004545. Le logarithme en base 2 vaut 0,006543. Multiplié par 1200, cela donne **7,85 cents**. Un orchestre qui s’accorde sur 442 est environ 8 cents au-dessus du diapason standard.
- **440 Hz et 432 Hz.** 432 / 440 = 0,981818. Le logarithme vaut −0,026472. Multiplié par 1200, cela donne **−31,77 cents**. Un La = 432 Hz est donc un peu moins d’un tiers de demi-ton plus bas. Nous examinons cet accord dans [432 Hz ou 440 Hz](learn:tuning-432).

Pour faire le chemin inverse, des cents vers les hertz : f2 = f1 × 2^(cents / 1200).

## Ce que valent quelques cents en hertz

Avec La4 = 440 Hz, monter d’un certain nombre de cents donne :

| Cents au-dessus du La4 | Fréquence | Différence | Battements par seconde avec 440 Hz |
|---|---|---|---|
| 1 | 440,25 Hz | 0,25 Hz | 1 battement toutes les 4 secondes |
| 5 | 441,27 Hz | 1,27 Hz | environ 1,3 |
| 10 | 442,55 Hz | 2,55 Hz | environ 2,5 |
| 20 | 445,11 Hz | 5,11 Hz | environ 5 |
| 50 | 452,89 Hz | 12,89 Hz | environ 13 |
| 100 | 466,16 Hz | 26,16 Hz | la note suivante, La♯4 |

Comme les cents sont des rapports, un même nombre de cents représente moins de hertz pour les notes graves et plus pour les notes aiguës. Dix cents font environ 1,3 Hz au La3 et environ 5,1 Hz au La5. Tu peux retrouver chaque note dans notre [tableau des fréquences des notes](learn:note-frequencies).

## Quelle différence peut-on entendre ?

Il n’y a pas de chiffre unique. La plus petite différence de hauteur qu’une personne peut détecter (le « seuil différentiel ») dépend de la façon dont on la teste.

**Deux sons l’un après l’autre.** Dans de très bonnes conditions, des auditeurs entraînés sont remarquablement précis. Dans une expérience classique, trois auditeurs entraînés distinguaient des sons de 200 millisecondes autour de 1000 Hz quand ils différaient de 1,8 Hz en moyenne (Moore, 1974, d’après la synthèse de Mathias et al., 2010). Cela fait environ **3 cents**.

Les conditions comptent toutefois beaucoup. Une analyse de 12 études portant sur 77 auditeurs a montré que le seuil augmente quand les sons sont plus courts ou plus faibles, et qu’il grimpe fortement, mesuré en hertz, au-delà de 1000 à 2000 Hz environ (Micheyl et al., 2012).

**L’entraînement compte aussi.** Dans une étude avec 30 musiciens classiques et 30 non-musiciens, les non-musiciens avaient d’abord besoin de différences plus de six fois plus grandes que les musiciens. Avec de la pratique, ils les ont rattrapés : un second groupe de non-musiciens a atteint le niveau des musiciens après quatre à huit heures d’entraînement à la tâche (Micheyl et al., 2006).

**Des oreilles non entraînées peuvent être très loin du compte.** Quand la hauteur de départ changeait au hasard d’un essai à l’autre, deux auditeurs d’une étude avaient besoin de bien plus de 100 cents, plus d’un demi-ton, pour détecter un changement (Mathias et al., 2010).

**Deux sons en même temps.** C’est une autre situation. Deux sons proches joués ensemble produisent des **battements** : le volume gonfle et retombe à une cadence égale à la différence en hertz. 440 Hz et 441 Hz (3,9 cents d’écart) battent une fois par seconde. En comptant les battements, les accordeurs règlent les cordes bien plus précisément que quiconque ne peut le faire en comparant deux notes de mémoire.

::game

## Le tempérament égal est « faux » exprès

Les intervalles qui sonnent le plus purs ont des rapports de fréquences simples : 3:2 pour une quinte juste, 5:4 pour une tierce majeure. C’est ce qu’on appelle l’intonation juste. Le tempérament égal divise plutôt l’octave en douze pas identiques, pour que toutes les tonalités sonnent de la même façon. Le prix à payer est une petite erreur connue sur chaque intervalle, sauf l’octave :

| Intervalle | Rapport juste | Taille juste | Tempérament égal | Différence |
|---|---|---|---|---|
| Quinte juste | 3:2 | 701,96 cents | 700 cents | 1,96 cent trop bas |
| Quarte juste | 4:3 | 498,04 cents | 500 cents | 1,96 cent trop haut |
| Tierce majeure | 5:4 | 386,31 cents | 400 cents | 13,69 cents trop haut |
| Tierce mineure | 6:5 | 315,64 cents | 300 cents | 15,64 cents trop bas |

Chaque tierce majeure d’un piano est donc presque 14 cents plus large qu’une tierce pure, et personne ne quitte la salle de concert pour autant. Les chœurs et les quatuors à cordes resserrent souvent leurs tierces vers la taille pure sans y penser. C’est le meilleur argument contre l’idée que le zéro d’un accordeur serait la seule vérité.

## Ce que montre un accordeur

Un accordeur électronique mesure la fréquence que tu joues, trouve la note la plus proche en tempérament égal et affiche ton écart en cents. L’échelle va généralement de −50 à +50, car 50 cents, c’est exactement la moitié du chemin vers la note suivante. Moins signifie trop bas, plus signifie trop haut.

La plupart des accordeurs permettent aussi de changer la référence, de La4 = 440 Hz à 442, 432 ou une autre valeur. Cela décale toutes les notes du même nombre de cents. Tu peux l’essayer avec notre [générateur de fréquences en ligne](learn:tone-generator), où le La4 est réglable.

## Qu’est-ce qui est « juste » ?

Ce sont des règles pratiques tirées de l’expérience, pas des résultats de recherche :

- **À environ 5 cents près :** juste pour presque tous les usages musicaux. Sur de longues notes à l’unisson, on peut encore entendre un battement lent.
- **10 à 20 cents :** les musiciens expérimentés le remarquent sur les notes tenues et les accords. Rappelle-toi que les tierces du tempérament égal se situent dans cette zone et sont acceptées tous les jours.
- **Autour de 30 cents et plus :** nettement désagréable pour la plupart des auditeurs quand on l’entend à côté d’une note correcte.
- **50 cents :** un quart de ton, à mi-chemin entre deux notes.

Le contexte change tout. Une mélodie rapide cache des erreurs qu’un accord tenu met à nu. Et nommer une note est une autre compétence que l’accorder : pour nommer une note, il suffit de tomber dans la bonne case de 100 cents. Tu trouveras plus de détails sur les deux compétences dans [Oreille absolue et oreille relative](learn:absolute-vs-relative).

## Où intervient Absolute Pitch Trainer

L’app t’entraîne à nommer les notes, et ce n’est pas un accordeur. Mais elle a un mode construit autour des cents : le **Curseur de hauteur**. Dans le Jeu libre, tu fais glisser ton doigt pour jouer n’importe quelle hauteur et tu vois la note, les cents et les hertz changer en direct. Cette partie est gratuite. Le Test (Premium) masque l’affichage, te demande de retrouver un son sur le curseur et te note en cents.

::app

## Sources

1. Ellis, A. J. (1885). On the musical scales of various nations. *Journal of the Society of Arts, 33*(1688), 485–527. [Scan at IMSLP](https://imslp.org/wiki/On_the_Musical_Scales_of_Various_Nations_(Ellis,_Alexander_John))
2. Mathias, S. R., Micheyl, C., & Bailey, P. J. (2010). Stimulus uncertainty and insensitivity to pitch-change direction. *Journal of the Acoustical Society of America, 127*(5), 3026–3037. [doi:10.1121/1.3365252](https://doi.org/10.1121/1.3365252)
3. Micheyl, C., Delhommeau, K., Perrot, X., & Oxenham, A. J. (2006). Influence of musical and psychoacoustical training on pitch discrimination. *Hearing Research, 219*(1–2), 36–47. [doi:10.1016/j.heares.2006.05.004](https://doi.org/10.1016/j.heares.2006.05.004)
4. Micheyl, C., Xiao, L., & Oxenham, A. J. (2012). Characterizing the dependence of pure-tone frequency difference limens on frequency, duration, and level. *Hearing Research, 292*(1–2), 1–13. [doi:10.1016/j.heares.2012.07.004](https://doi.org/10.1016/j.heares.2012.07.004)
5. Moore, B. C. J. (1974). Relation between the critical bandwidth and the frequency-difference limen. *Journal of the Acoustical Society of America, 55*(2), 359. [doi:10.1121/1.1914512](https://doi.org/10.1121/1.1914512)
