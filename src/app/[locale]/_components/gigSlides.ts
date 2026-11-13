// Gig Poster showcase (app 1.8): the six store slides per locale, shown while the Gig Poster look is active.
// Generated from marketing-videos/synthcut/build_shots_scene.py (COPY); the images come from
// scripts/copy-gig-screens.py. The alt text is the slide's own label and headline, since the image carries text.
import type { Locale } from "../_dictionaries/config";

export type GigSlide = { file: string; alt: string };

export const GIG_SLIDES: Record<Locale, GigSlide[]> = {
  "en": [
    {
      "file": "01-hero",
      "alt": "PERFECT PITCH, TRAINABLE: Hear it. Name it. Get it right."
    },
    {
      "file": "02-puretone",
      "alt": "NEW · PURE TONE: No piano. No violin. Just the note."
    },
    {
      "file": "03-octaves",
      "alt": "CUSTOM NOTES: Low notes? High notes? Pick your octave."
    },
    {
      "file": "04-levels",
      "alt": "EVERY LEVEL: Nine levels. All open. Start anywhere."
    },
    {
      "file": "05-melodies",
      "alt": "MELODIES: Starts slow. Gets fast. Can you keep up?"
    },
    {
      "file": "06-themes",
      "alt": "THEMES: Five looks. One ear. Pick yours."
    }
  ],
  "de": [
    {
      "file": "01-hero",
      "alt": "ABSOLUTES GEHÖR, TRAINIERBAR: Hör hin. Bestimme den Ton. Treffer."
    },
    {
      "file": "02-puretone",
      "alt": "NEU · REINER TON: Kein Klavier. Keine Geige. Nur der Ton."
    },
    {
      "file": "03-octaves",
      "alt": "EIGENE NOTEN: Tiefe Töne? Hohe Töne? Deine Oktave."
    },
    {
      "file": "04-levels",
      "alt": "ALLE LEVEL: Neun Level. Alle offen. Leg einfach los."
    },
    {
      "file": "05-melodies",
      "alt": "TONFOLGEN: Erst langsam. Dann schnell. Hältst du mit?"
    },
    {
      "file": "06-themes",
      "alt": "FARBSCHEMA: Fünf Looks. Ein Gehör. Wähl deinen."
    }
  ],
  "fr": [
    {
      "file": "01-hero",
      "alt": "OREILLE PARFAITE, ENTRAÎNABLE: Écoute-la. Nomme-la. Trouve-la."
    },
    {
      "file": "02-puretone",
      "alt": "NOUVEAU · SON PUR: Pas de piano. Pas de violon. Juste la note."
    },
    {
      "file": "03-octaves",
      "alt": "NOTES AU CHOIX: Notes graves ? Notes aiguës ? Choisis ton octave."
    },
    {
      "file": "04-levels",
      "alt": "TOUS LES NIVEAUX: Neuf niveaux. Tous ouverts. Commence où tu veux."
    },
    {
      "file": "05-melodies",
      "alt": "MÉLODIES: Lent au début. Puis rapide. Tu suis ?"
    },
    {
      "file": "06-themes",
      "alt": "THÈMES: Cinq looks. Une oreille. Choisis le tien."
    }
  ],
  "es": [
    {
      "file": "01-hero",
      "alt": "OÍDO PERFECTO, ENTRENABLE: Escúchala. Nómbrala. Aciértala."
    },
    {
      "file": "02-puretone",
      "alt": "NUEVO · TONO PURO: Sin piano. Sin violín. Solo la nota."
    },
    {
      "file": "03-octaves",
      "alt": "NOTAS A ELECCIÓN: ¿Notas graves? ¿Notas agudas? Elige tu octava."
    },
    {
      "file": "04-levels",
      "alt": "TODOS LOS NIVELES: Nueve niveles. Todos abiertos. Empieza donde quieras."
    },
    {
      "file": "05-melodies",
      "alt": "MELODÍAS: Empieza lento. Se acelera. ¿Sigues el ritmo?"
    },
    {
      "file": "06-themes",
      "alt": "TEMAS: Cinco estilos. Un oído. Elige el tuyo."
    }
  ],
  "ja": [
    {
      "file": "01-hero",
      "alt": "絶対音感は鍛えられる: 聴いて、当てて、身につく。"
    },
    {
      "file": "02-puretone",
      "alt": "新登場 · 純音: ピアノなし。バイオリンなし。音だけ。"
    },
    {
      "file": "03-octaves",
      "alt": "カスタム音: 低い音？高い音？オクターブを選ぼう。"
    },
    {
      "file": "04-levels",
      "alt": "全レベル: 9つのレベル。すべて解放。どこからでも。"
    },
    {
      "file": "05-melodies",
      "alt": "メロディー: 最初はゆっくり。だんだん速く。ついてこれる？"
    },
    {
      "file": "06-themes",
      "alt": "テーマ: 5つのデザイン。耳はひとつ。好きなのを選ぼう。"
    }
  ],
  "zh-Hans": [
    {
      "file": "01-hero",
      "alt": "绝对音感，可训练: 听音，说出音名，答对它。"
    },
    {
      "file": "02-puretone",
      "alt": "全新 · 纯音: 没有钢琴。没有小提琴。只有音。"
    },
    {
      "file": "03-octaves",
      "alt": "自选音: 低音？高音？八度你来选。"
    },
    {
      "file": "04-levels",
      "alt": "全部关卡: 九个关卡。全部开放。从哪开始都行。"
    },
    {
      "file": "05-melodies",
      "alt": "旋律: 先慢，再快。你跟得上吗？"
    },
    {
      "file": "06-themes",
      "alt": "主题: 五种外观。一双耳朵。选你喜欢的。"
    }
  ]
};

// "New" tag next to Gig Poster in the theme switcher (same words as on the store slide).
export const NEW_LABEL: Record<Locale, string> = {
  "en": "NEW",
  "de": "NEU",
  "fr": "NOUVEAU",
  "es": "NUEVO",
  "ja": "新登場",
  "zh-Hans": "新"
};
