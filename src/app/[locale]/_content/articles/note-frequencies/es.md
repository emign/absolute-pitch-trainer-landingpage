---
title: "Frecuencias de las notas musicales en Hz: tabla interactiva"
description: Tabla interactiva y gratuita con las frecuencias de las notas en Hz, de Do0 a Si8. Ajusta tu afinación (la 440), toca una nota para oírla y copia la tabla.
eyebrow: Herramienta gratuita
lead: Todas las notas de Do0 a Si8 con su frecuencia en Hz. Cambia la afinación del La4, toca una celda para oír el tono y copia la tabla entera.
---

## Cómo leer la tabla

Cada fila es una de las doce notas y cada columna, una octava. El número de una celda es la frecuencia de esa nota en hercios (Hz), es decir, vibraciones por segundo. La tabla usa la notación científica: el Do4 es el do central y el La4 es la nota a la que afinan las orquestas.

Toca cualquier celda para oír un tono sinusoidal puro de esa frecuencia. El panel bajo la tabla muestra además el número MIDI, la tecla del piano, la longitud de onda en el aire y la frecuencia un [cent](learn:cents) y un semitono más aguda. Puedes limitar la tabla al rango de un piano o copiarla en una hoja de cálculo.

## La fórmula detrás de los números

La música occidental usa el temperamento igual. Una octava duplica la frecuencia, y la octava se divide en doce semitonos iguales. Así, cada semitono multiplica la frecuencia por la raíz duodécima de 2, que es aproximadamente 1,05946. En resumen, con n semitonos por encima del La4:

frecuencia = La4 × 2^(n / 12)

Por eso el La3 es 220 Hz, el La4 es 440 Hz y el La5 es 880 Hz. Si quieres jugar con estos números de oído, el [generador de tonos](learn:tone-generator) te permite producir cualquier frecuencia.

## Octava 4 con La4 = 440 Hz

| Nota | Frecuencia (Hz) |
|---|---|
| Do4 (do central) | 261,63 |
| Do♯4 | 277,18 |
| Re4 | 293,66 |
| Re♯4 | 311,13 |
| Mi4 | 329,63 |
| Fa4 | 349,23 |
| Fa♯4 | 369,99 |
| Sol4 | 392,00 |
| Sol♯4 | 415,30 |
| La4 | 440,00 |
| La♯4 | 466,16 |
| Si4 | 493,88 |

## Qué cambia con 442 Hz o 432 Hz

El diapasón estándar es La4 = 440 Hz. Muchas orquestas europeas afinan algo más alto, a 442 Hz, porque un sonido un poco más brillante se proyecta bien. Si pones el campo de arriba en 442, todos los números de la tabla suben en la misma proporción, alrededor de un 0,45 por ciento. Algunas personas prefieren el La4 = 432 Hz, que suena ligeramente más grave. Lee [qué hay realmente detrás de la afinación a 432 Hz](learn:tuning-432) antes de decidir que tiene algo especial. La música barroca suele tocarse a unos 415 Hz, aproximadamente un semitono por debajo del tono moderno.

## El rango de un piano y el de tus oídos

Un piano estándar tiene 88 teclas, del La0 a 27,50 Hz al Do8 a 4186,01 Hz. Las notas de las octavas más graves se oyen mal en altavoces pequeños, por eso ayudan los auriculares.

El oído humano alcanza aproximadamente de 20 Hz a 20 kHz. El límite superior baja con la edad, así que muchos adultos ya no oyen la parte más aguda de ese rango.

## De los números a los oídos

Saber que el La4 son 440 Hz es una cosa; reconocerlo sin referencia, otra. Eso es el oído absoluto, y puedes comprobar en qué punto estás con el [test de oído absoluto](learn:pitch-test).

::app
