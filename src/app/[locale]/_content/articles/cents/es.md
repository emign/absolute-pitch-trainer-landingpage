---
title: ¿Qué es un cent en música? Cents, semitonos y afinación explicados
description: Un cent en música es la centésima parte de un semitono: una octava tiene 1200 cents. Fórmula, tabla en hercios y cuántos cents se pueden oír de verdad.
eyebrow: Fundamentos
lead: Un cent es la centésima parte de un semitono temperado. Entre dos teclas contiguas del piano hay 100 cents, y en una octava, 1200. Los músicos usan los cents para decir con exactitud lo lejos que está una nota de donde debería estar.
---

## La definición

Un cent es una unidad para la **distancia entre dos alturas**. Se define así:

- una octava tiene **1200 cents**,
- un semitono en temperamento igual (de una tecla del piano a la siguiente) tiene **100 cents**.

La unidad se remonta al erudito inglés Alexander Ellis, que la introdujo en la década de 1880. Su artículo de 1885 sobre las escalas de distintas culturas musicales da todos los intervalos en cents, lo que permitió comparar por primera vez afinaciones de todo el mundo (Ellis, 1885).

Los cents son **logarítmicos**. Un cent no es un número fijo de hercios, sino una proporción fija: subir un cent multiplica la frecuencia por aproximadamente 1,00058. Eso concuerda con cómo oyes. Una octava suena siempre como «el mismo paso», aunque del La3 al La4 abarque 220 Hz y del La4 al La5, 440 Hz. En cents, las dos son 1200.

## La fórmula

Para obtener la distancia en cents entre dos frecuencias f1 y f2:

**cents = 1200 × log2(f2 / f1)**

Dos ejemplos resueltos:

- **440 Hz y 442 Hz.** 442 / 440 = 1,004545. El logaritmo en base 2 de eso es 0,006543. Multiplicado por 1200 da **7,85 cents**. Una orquesta que afina a 442 está unos 8 cents por encima del diapasón estándar.
- **440 Hz y 432 Hz.** 432 / 440 = 0,981818. El logaritmo es −0,026472. Multiplicado por 1200 da **−31,77 cents**. Es decir, el La = 432 Hz está algo menos de un tercio de semitono más grave. Esa afinación la vemos en [432 Hz frente a 440 Hz](learn:tuning-432).

Para ir en sentido contrario, de cents a hercios: f2 = f1 × 2^(cents / 1200).

## Cuántos hercios son unos pocos cents

Con La4 = 440 Hz, subir un número de cents da:

| Cents por encima del La4 | Frecuencia | Diferencia | Pulsaciones por segundo frente a 440 Hz |
|---|---|---|---|
| 1 | 440,25 Hz | 0,25 Hz | 1 pulsación cada 4 segundos |
| 5 | 441,27 Hz | 1,27 Hz | unas 1,3 |
| 10 | 442,55 Hz | 2,55 Hz | unas 2,5 |
| 20 | 445,11 Hz | 5,11 Hz | unas 5 |
| 50 | 452,89 Hz | 12,89 Hz | unas 13 |
| 100 | 466,16 Hz | 26,16 Hz | la nota siguiente, La♯4 |

Como los cents son proporciones, el mismo número de cents son menos hercios en las notas graves y más en las agudas. Diez cents son unos 1,3 Hz en el La3 y unos 5,1 Hz en el La5. Puedes consultar todas las notas en nuestra [tabla de frecuencias de las notas](learn:note-frequencies).

## ¿Qué diferencia mínima puedes oír?

No hay una cifra única. La menor diferencia de altura que una persona puede detectar (el «umbral diferencial») depende de cómo se mida.

**Dos tonos, uno tras otro.** En muy buenas condiciones, los oyentes entrenados son sorprendentemente precisos. En un experimento clásico, tres oyentes entrenados distinguían tonos de 200 milisegundos cerca de 1000 Hz cuando diferían en 1,8 Hz de media (Moore, 1974, según el resumen de Mathias et al., 2010). Eso son unos **3 cents**.

Las condiciones influyen mucho, eso sí. Un análisis de 12 estudios con 77 oyentes encontró que el umbral crece cuando los tonos son más cortos o más suaves, y que, medido en hercios, sube con fuerza por encima de aproximadamente 1000 a 2000 Hz (Micheyl et al., 2012).

**El entrenamiento también cuenta.** En un estudio con 30 músicos clásicos y 30 no músicos, al principio los no músicos necesitaban diferencias más de seis veces mayores que los músicos. Con práctica los alcanzaron: un segundo grupo de no músicos llegó al nivel de los músicos tras cuatro a ocho horas de entrenamiento en la tarea (Micheyl et al., 2006).

**Un oído sin entrenar puede quedarse muy lejos.** Cuando la altura de partida saltaba al azar de una prueba a otra, dos oyentes de un estudio necesitaron bastante más de 100 cents, más de un semitono, para detectar un cambio (Mathias et al., 2010).

**Dos tonos a la vez.** Es una situación distinta. Dos tonos cercanos que suenan juntos producen **pulsaciones**: el volumen crece y decrece a un ritmo igual a la diferencia en hercios. 440 Hz y 441 Hz (3,9 cents de distancia) pulsan una vez por segundo. Contando pulsaciones, los afinadores igualan cuerdas con mucha más precisión de la que nadie logra comparando dos notas de memoria.

::game

## El temperamento igual está «desafinado» a propósito

Los intervalos de sonido más puro tienen proporciones de frecuencia simples: 3:2 para una quinta justa, 5:4 para una tercera mayor. Es lo que se llama entonación justa. El temperamento igual, en cambio, divide la octava en doce pasos idénticos para que todas las tonalidades suenen igual. El precio es un pequeño error conocido en todos los intervalos salvo la octava:

| Intervalo | Proporción justa | Tamaño justo | Temperamento igual | Diferencia |
|---|---|---|---|---|
| Quinta justa | 3:2 | 701,96 cents | 700 cents | 1,96 cents más baja |
| Cuarta justa | 4:3 | 498,04 cents | 500 cents | 1,96 cents más alta |
| Tercera mayor | 5:4 | 386,31 cents | 400 cents | 13,69 cents más alta |
| Tercera menor | 6:5 | 315,64 cents | 300 cents | 15,64 cents más baja |

Así que cada tercera mayor de un piano es casi 14 cents más ancha que una pura, y nadie se va del concierto por eso. Los coros y los cuartetos de cuerda suelen estrechar sus terceras hacia el tamaño puro sin pensarlo. Es el mejor argumento contra tomar el cero del afinador como única verdad.

## Qué muestra un afinador

Un afinador electrónico mide la frecuencia que tocas, busca la nota más cercana en temperamento igual y te muestra tu distancia a ella en cents. La escala suele ir de −50 a +50, porque 50 cents es justo la mitad del camino hasta la nota siguiente. Menos significa bajo (demasiado grave), más significa alto (demasiado agudo).

La mayoría de los afinadores también permite cambiar la referencia del La4 = 440 Hz a 442, 432 u otro valor. Eso desplaza todas las notas el mismo número de cents. Puedes probarlo con nuestro [generador de tonos online](learn:tone-generator), donde el La4 es ajustable.

## ¿Qué cuenta como «afinado»?

Son reglas prácticas de la experiencia, no resultados de investigación:

- **Dentro de unos 5 cents:** afinado para casi cualquier fin musical. En notas largas al unísono aún puede oírse una pulsación lenta.
- **De 10 a 20 cents:** los intérpretes con experiencia lo notan en notas sostenidas y acordes. Recuerda que las terceras del temperamento igual están en ese rango y se aceptan a diario.
- **Alrededor de 30 cents o más:** claramente desagradable para la mayoría de los oyentes frente a una nota correcta.
- **50 cents:** un cuarto de tono, a medio camino entre dos notas.

El contexto lo cambia todo. Una melodía rápida esconde errores que un acorde sostenido deja al descubierto. Y nombrar una nota es una habilidad distinta de afinarla: para nombrarla basta con caer en el hueco correcto de 100 cents. Más sobre las dos habilidades en [Oído absoluto vs. oído relativo](learn:absolute-vs-relative).

## Dónde entra Absolute Pitch Trainer

La app te entrena para nombrar notas y no es un afinador. Pero tiene un modo construido en torno a los cents: el **Control de tono**. En Juego libre deslizas el dedo para tocar cualquier altura y ves cambiar en directo la nota, los cents y los hercios. Esa parte es gratuita. La Prueba (Premium) oculta la lectura, te pide encontrar un tono con el control y te puntúa en cents.

::app

## Fuentes

1. Ellis, A. J. (1885). On the musical scales of various nations. *Journal of the Society of Arts, 33*(1688), 485–527. [Scan at IMSLP](https://imslp.org/wiki/On_the_Musical_Scales_of_Various_Nations_(Ellis,_Alexander_John))
2. Mathias, S. R., Micheyl, C., & Bailey, P. J. (2010). Stimulus uncertainty and insensitivity to pitch-change direction. *Journal of the Acoustical Society of America, 127*(5), 3026–3037. [doi:10.1121/1.3365252](https://doi.org/10.1121/1.3365252)
3. Micheyl, C., Delhommeau, K., Perrot, X., & Oxenham, A. J. (2006). Influence of musical and psychoacoustical training on pitch discrimination. *Hearing Research, 219*(1–2), 36–47. [doi:10.1016/j.heares.2006.05.004](https://doi.org/10.1016/j.heares.2006.05.004)
4. Micheyl, C., Xiao, L., & Oxenham, A. J. (2012). Characterizing the dependence of pure-tone frequency difference limens on frequency, duration, and level. *Hearing Research, 292*(1–2), 1–13. [doi:10.1016/j.heares.2012.07.004](https://doi.org/10.1016/j.heares.2012.07.004)
5. Moore, B. C. J. (1974). Relation between the critical bandwidth and the frequency-difference limen. *Journal of the Acoustical Society of America, 55*(2), 359. [doi:10.1121/1.1914512](https://doi.org/10.1121/1.1914512)
