# Translation brief: Learn articles for absolutepitchtrainer.app

Source folder: /Users/nico/Documents/dev/landingpage-ratgeber/src/app/[locale]/_content/articles/
English masters: <id>/en.md in every folder there (the brief you got names the ones to translate).
Write your language's file next to each: <id>/<LOCALE>.md (e.g. adults/de.md). Touch NO other file.

## Goal
Native-quality web articles that rank in Google for the main search terms of your language and read as if written by a native-speaking music teacher. Natural, not literal. Same facts, same structure, same order of sections. Do NOT add facts, numbers, studies or claims that are not in the English text; do not drop any.

## Format rules (the build parses these, break them and the page breaks)
- Keep the frontmatter block (--- … ---) with exactly the keys title, description, eyebrow, lead. Translate the values. Keep a value on one line. If a value contains a colon, wrap the whole value in double quotes (as in the English file).
- description: 140–160 characters for Latin scripts; for ja/zh 70–110 characters. Must contain the main keyword.
- title: contains the main keyword, ideally near the start; max ~65 characters (ja/zh ~32 characters).
- Keep every Markdown element: "## " and "### " headings, lists, tables (same columns), bold, links.
- Keep directive lines exactly as they are, alone on their line: ::app  ::test  ::game
- Keep internal links exactly as written, e.g. (learn:adults) (learn:pitch-test) (learn:tone-generator). Translate only the link text.
- The final section "## Sources": translate the heading only (de "Quellen", fr "Sources", es "Fuentes", ja "出典", zh-Hans "参考来源"). Keep every citation entry unchanged in English (titles, journals, DOIs).
- Author names (Van Hedger, Wong, Miyazaki, Levitin …) stay in Latin script; in ja/zh you may add nothing to them.

## Language rules
- Informal address everywhere (du / tu / tú; ja: polite です・ます style; zh: 你).
- Note names exactly as the app shows them:
  - de: C, D, E, F, G, A, H; black keys C♯/D♭ … A♯/B (German B = B♭). "B" in English text means H in German! E.g. "C3 to B5" → "C3 bis H5". "E and F" stays "E und F". "F♯" stays "F♯".
  - fr: Do, Ré, Mi, Fa, Sol, La, Si (Do♯, Ré♭ …). Octave numbers as "Do3 à Si5".
  - es: Do, Re, Mi, Fa, Sol, La, Si (Do♯, Re♭ …). "Do3 a Si5".
  - ja: ド, レ, ミ, ファ, ソ, ラ, シ (ド♯, レ♭ …). Octave: "C3〜B5" may be written as "ド3〜シ5".
  - zh-Hans: letter names C D E F G A B as in English.
  - "A = 440 Hz" stays as is in all languages (fr/es/ja may write "La = 440 Hz", "ラ＝440 Hz").
- App feature names exactly as in the app:
  - Ear Reset: de Ohr-Reset · fr Réinitialiser l’oreille · es Reinicio del oído · ja 耳のリセット · zh 耳朵重置
  - Weak Notes: de Schwache Noten · fr Notes Faibles · es Notas Débiles · ja 苦手な音 · zh 薄弱音
  - Daily Challenge: de Tägliche Herausforderung · fr Défi quotidien · es Reto Diario · ja デイリーチャレンジ · zh 每日挑战
  - AI Coach: de KI-Coach · fr Coach IA · es Coach con IA · ja AIコーチ · zh AI 教练
  - Premium: de/fr/es Premium · ja プレミアム · zh 高级版
  - "level": de Level · fr niveau · es nivel · ja レベル · zh 等级
  - The app name "Absolute Pitch Trainer" and the game name "Who did it?" stay in English.
- Main search terms to use naturally (title, lead, first section, a couple of headings):
  - de: "absolutes Gehör" (main), "absolutes Gehör lernen", "absolutes Gehör trainieren", "absolutes Gehör Test", "relatives Gehör". Say "Gehörtraining", NEVER "Ohrtraining"/"Ohr-Training". "Perfect Pitch" may appear once in brackets as the English term.
  - fr: "oreille absolue" (main), "apprendre l’oreille absolue", "test d’oreille absolue", "oreille relative", "entraînement de l’oreille / éducation de l’oreille".
  - es: "oído absoluto" (main), "aprender oído absoluto", "test de oído absoluto", "oído relativo", "entrenamiento auditivo".
  - ja: "絶対音感" (main), "絶対音感 大人", "絶対音感 トレーニング", "絶対音感テスト", "相対音感".
  - zh-Hans: "绝对音感" (main), "成年人 绝对音感", "绝对音感训练", "绝对音感测试", "相对音感".
- Typography:
  - de: „Anführungszeichen“, Gedankenstrich " – ", "40 %" with a no-break space (U+00A0) before %, decimal comma (2,6 Halbtöne).
  - fr: « guillemets » with no-break spaces inside, no-break space (U+00A0) before ! ? : ; % and before »; after «. Decimal comma.
  - es: ¿…? ¡…!, decimal comma, "40 %" with no-break space.
  - ja / zh-Hans: full-width punctuation （、。：！？「」）; zh: one normal space between Chinese characters and Latin letters or digits ("24 个", "Van Hedger 等人"); ja: no spaces around Latin words is fine, but keep numbers half-width.
- Headings in the table header and body: translate; keep the table's meaning.

## Added 2026-12-19 (tools and articles 4–9)
- Keep external links (https://…) and their URLs unchanged; translate only the link text if it is not a title.
- Names of real people, bands, works, journals and institutions stay in their original form (ja/zh may add the common local name in brackets once for very famous people, e.g. モーツァルト (Mozart)).
- Transposing instruments: use the normal instrument names of your language. de: "B-Klarinette", "Trompete in B", "Altsaxophon in Es", "Horn in F", written pitch = "notierter Ton", concert pitch = "klingender Ton"; fr: "clarinette en si♭", "sons réels" / "notes écrites"; es: "clarinete en si♭", "sonido real" / "nota escrita"; ja: "B♭管", "実音" / "記譜音"; zh-Hans: "降B调单簧管", "实际音高" / "记谱音高".
- Units stay: Hz, cents (de "Cent", fr "cents", es "cents", ja "セント", zh "音分").
- Extra search terms: de "Tongenerator online", "Stimmgabel online 440 Hz", "Frequenztabelle Noten", "Kammerton"; fr "générateur de fréquences", "diapason en ligne", "fréquences des notes", "la 440"; es "generador de tonos online", "diapasón online", "frecuencias de las notas", "la 440"; ja "トーンジェネレーター", "音叉 440Hz", "音名 周波数 一覧", "基準ピッチ"; zh-Hans "在线音频发生器", "音叉 440Hz", "音符频率表", "标准音高".

## Check before you finish
- Re-read your files once completely for natural flow and for the rules above (frontmatter keys, directives, learn: links, sources unchanged, note names).
- Report back: the file paths, and any phrase you were unsure about.
