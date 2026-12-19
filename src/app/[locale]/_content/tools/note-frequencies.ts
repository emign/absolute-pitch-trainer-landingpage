import type { Locale } from "../../_dictionaries/config";

/** Strings of the note frequency chart. {x} are placeholders. */
export type FrequencyChartStrings = {
  /** Decimal separator of the language. */
  decimal: string;
  refTitle: string;
  refLabel: string;
  refMinus: string;
  refPlus: string;
  presetsLabel: string;
  rangeLabel: string;
  rangeAll: string;
  rangePiano: string;
  copy: string;
  copied: string;
  tableLabel: string;
  noteHeader: string;
  octaveHeader: string;
  /** Short note under the table (notation, legend). */
  tableNote: string;
  lowHint: string;
  detailTitle: string;
  detailEmpty: string;
  fNote: string;
  fFreq: string;
  fMidi: string;
  fKey: string;
  fWave: string;
  fCent: string;
  fSemi: string;
  /** {note}, {freq} */
  playAria: string;
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
};

export const FREQUENCY_CHART_UI: Record<Locale, FrequencyChartStrings> = {
  en: {
    decimal: ".",
    refTitle: "Concert pitch",
    refLabel: "Frequency of A4 in Hz",
    refMinus: "Lower A4 by 1 Hz",
    refPlus: "Raise A4 by 1 Hz",
    presetsLabel: "Presets",
    rangeLabel: "Range",
    rangeAll: "All octaves",
    rangePiano: "Piano range only (A0 to C8)",
    copy: "Copy table",
    copied: "Copied",
    tableLabel: "Note frequencies in Hz by note and octave. Select a cell to hear the tone.",
    noteHeader: "Note",
    octaveHeader: "Octave",
    tableNote:
      "Scientific pitch notation: C4 is middle C and A4 is the tuning note. Orange frame: A4. Blue frame: C4. Equal temperament. Tap a cell to hear a sine tone.",
    lowHint: "Octaves 0 and 1 are very low. Phone speakers barely reproduce them, so use headphones or a larger speaker.",
    detailTitle: "Selected note",
    detailEmpty: "Tap any cell in the table to hear it and see its details here.",
    fNote: "Note",
    fFreq: "Frequency",
    fMidi: "MIDI number",
    fKey: "Piano key (1 to 88)",
    fWave: "Wavelength in air (343 m/s at 20 °C)",
    fCent: "One cent higher",
    fSemi: "One semitone higher",
    playAria: "{note}, {freq} Hz, play",
    ctaTitle: "Know these notes by ear",
    ctaBody:
      "Absolute Pitch Trainer teaches you to recognise notes by ear, with no reference tone. A few minutes a day, free to start.",
    ctaButton: "Download on the App Store",
  },
  de: {
    decimal: ",",
    refTitle: "Kammerton",
    refLabel: "Frequenz von A4 in Hz",
    refMinus: "A4 um 1 Hz senken",
    refPlus: "A4 um 1 Hz erhöhen",
    presetsLabel: "Voreinstellungen",
    rangeLabel: "Bereich",
    rangeAll: "Alle Oktaven",
    rangePiano: "Nur Klavierumfang (A0 bis C8)",
    copy: "Tabelle kopieren",
    copied: "Kopiert",
    tableLabel: "Tonfrequenzen in Hz nach Ton und Oktave. Wähle eine Zelle, um den Ton zu hören.",
    noteHeader: "Ton",
    octaveHeader: "Oktave",
    tableNote:
      "Wissenschaftliche Notation: C4 ist das eingestrichene C (mittleres C), A4 der Stimmton. Orange Rahmen: A4. Blauer Rahmen: C4. Gleichstufige Stimmung. Tippe auf eine Zelle, um einen Sinuston zu hören.",
    lowHint: "Die Oktaven 0 und 1 sind sehr tief. Handylautsprecher geben sie kaum wieder, nimm Kopfhörer oder einen größeren Lautsprecher.",
    detailTitle: "Gewählter Ton",
    detailEmpty: "Tippe auf eine Zelle der Tabelle, um den Ton zu hören und hier die Details zu sehen.",
    fNote: "Ton",
    fFreq: "Frequenz",
    fMidi: "MIDI-Nummer",
    fKey: "Klaviertaste (1 bis 88)",
    fWave: "Wellenlänge in Luft (343 m/s bei 20 °C)",
    fCent: "Ein Cent höher",
    fSemi: "Ein Halbton höher",
    playAria: "{note}, {freq} Hz, abspielen",
    ctaTitle: "Diese Töne nach Gehör erkennen",
    ctaBody:
      "Absolute Pitch Trainer bringt dir bei, Töne ohne Referenzton zu erkennen. Wenige Minuten am Tag, kostenlos starten.",
    ctaButton: "Im App Store laden",
  },
  fr: {
    decimal: ",",
    refTitle: "Diapason",
    refLabel: "Fréquence du La4 en Hz",
    refMinus: "Baisser le La4 de 1 Hz",
    refPlus: "Monter le La4 de 1 Hz",
    presetsLabel: "Préréglages",
    rangeLabel: "Étendue",
    rangeAll: "Toutes les octaves",
    rangePiano: "Étendue du piano seulement (La0 à Do8)",
    copy: "Copier le tableau",
    copied: "Copié",
    tableLabel: "Fréquences des notes en Hz par note et par octave. Choisis une case pour entendre le son.",
    noteHeader: "Note",
    octaveHeader: "Octave",
    tableNote:
      "Notation scientifique : le Do4 est le do central et le La4 la note du diapason. Cadre orange : La4. Cadre bleu : Do4. Tempérament égal. Touche une case pour entendre un son sinusoïdal.",
    lowHint: "Les octaves 0 et 1 sont très graves. Les haut-parleurs de téléphone les reproduisent à peine : utilise un casque ou une enceinte plus grande.",
    detailTitle: "Note sélectionnée",
    detailEmpty: "Touche une case du tableau pour l’entendre et voir ses détails ici.",
    fNote: "Note",
    fFreq: "Fréquence",
    fMidi: "Numéro MIDI",
    fKey: "Touche de piano (1 à 88)",
    fWave: "Longueur d’onde dans l’air (343 m/s à 20 °C)",
    fCent: "Un cent plus haut",
    fSemi: "Un demi-ton plus haut",
    playAria: "{note}, {freq} Hz, jouer",
    ctaTitle: "Reconnaître ces notes à l’oreille",
    ctaBody:
      "Absolute Pitch Trainer t’apprend à reconnaître les notes à l’oreille, sans note de référence. Quelques minutes par jour, gratuit pour commencer.",
    ctaButton: "Télécharger dans l’App Store",
  },
  es: {
    decimal: ",",
    refTitle: "Afinación de referencia",
    refLabel: "Frecuencia del La4 en Hz",
    refMinus: "Bajar el La4 1 Hz",
    refPlus: "Subir el La4 1 Hz",
    presetsLabel: "Valores predefinidos",
    rangeLabel: "Rango",
    rangeAll: "Todas las octavas",
    rangePiano: "Solo el rango del piano (La0 a Do8)",
    copy: "Copiar tabla",
    copied: "Copiado",
    tableLabel: "Frecuencias de las notas en Hz por nota y octava. Elige una celda para oír el sonido.",
    noteHeader: "Nota",
    octaveHeader: "Octava",
    tableNote:
      "Notación científica: el Do4 es el do central y el La4 la nota de afinación. Marco naranja: La4. Marco azul: Do4. Temperamento igual. Toca una celda para oír un tono sinusoidal.",
    lowHint: "Las octavas 0 y 1 son muy graves. Los altavoces del móvil apenas las reproducen: usa auriculares o un altavoz más grande.",
    detailTitle: "Nota seleccionada",
    detailEmpty: "Toca cualquier celda de la tabla para oírla y ver aquí sus detalles.",
    fNote: "Nota",
    fFreq: "Frecuencia",
    fMidi: "Número MIDI",
    fKey: "Tecla de piano (1 a 88)",
    fWave: "Longitud de onda en el aire (343 m/s a 20 °C)",
    fCent: "Un cent más agudo",
    fSemi: "Un semitono más agudo",
    playAria: "{note}, {freq} Hz, reproducir",
    ctaTitle: "Reconoce estas notas de oído",
    ctaBody:
      "Absolute Pitch Trainer te enseña a reconocer notas de oído, sin nota de referencia. Unos minutos al día, gratis para empezar.",
    ctaButton: "Descargar en el App Store",
  },
  ja: {
    decimal: ".",
    refTitle: "基準ピッチ",
    refLabel: "A4の周波数（Hz）",
    refMinus: "A4を1 Hz下げる",
    refPlus: "A4を1 Hz上げる",
    presetsLabel: "プリセット",
    rangeLabel: "表示範囲",
    rangeAll: "すべてのオクターブ",
    rangePiano: "ピアノの音域のみ（A0〜C8）",
    copy: "表をコピー",
    copied: "コピーしました",
    tableLabel: "音名とオクターブごとの周波数（Hz）。セルを選ぶと音が鳴ります。",
    noteHeader: "音名",
    octaveHeader: "オクターブ",
    tableNote:
      "科学的ピッチ表記です。C4が中央のド、A4が基準音です。オレンジの枠：A4。青い枠：C4。平均律で計算しています。セルをタップすると正弦波の音が鳴ります。",
    lowHint: "オクターブ0と1はとても低い音です。スマートフォンのスピーカーではほとんど再生されないので、ヘッドホンか大きめのスピーカーを使ってください。",
    detailTitle: "選んだ音",
    detailEmpty: "表のセルをタップすると音が鳴り、ここに詳細が表示されます。",
    fNote: "音名",
    fFreq: "周波数",
    fMidi: "MIDIノート番号",
    fKey: "ピアノの鍵盤番号（1〜88）",
    fWave: "空気中の波長（20 °Cで343 m/s）",
    fCent: "1セント上",
    fSemi: "1半音上",
    playAria: "{note}、{freq} Hz、再生",
    ctaTitle: "これらの音を耳で聞き分ける",
    ctaBody:
      "Absolute Pitch Trainer なら、基準音なしで音を聞き分ける練習ができます。毎日数分、無料で始められます。",
    ctaButton: "App Store でダウンロード",
  },
  "zh-Hans": {
    decimal: ".",
    refTitle: "标准音高",
    refLabel: "A4 的频率（Hz）",
    refMinus: "A4 降低 1 Hz",
    refPlus: "A4 升高 1 Hz",
    presetsLabel: "预设",
    rangeLabel: "范围",
    rangeAll: "所有八度",
    rangePiano: "仅钢琴音域（A0 到 C8）",
    copy: "复制表格",
    copied: "已复制",
    tableLabel: "按音名和八度列出的音高频率（Hz）。选择单元格即可听到该音。",
    noteHeader: "音名",
    octaveHeader: "八度",
    tableNote:
      "采用科学音高记谱法：C4 是中央 C，A4 是标准音。橙色边框：A4。蓝色边框：C4。按十二平均律计算。点按单元格可听到正弦波音。",
    lowHint: "第 0 和第 1 八度非常低，手机扬声器几乎无法播放，请使用耳机或更大的扬声器。",
    detailTitle: "所选音",
    detailEmpty: "点按表格中的任意单元格即可听到声音，并在这里查看详情。",
    fNote: "音名",
    fFreq: "频率",
    fMidi: "MIDI 编号",
    fKey: "钢琴键序号（1 到 88）",
    fWave: "空气中的波长（20 °C 时 343 m/s）",
    fCent: "高 1 音分",
    fSemi: "高 1 个半音",
    playAria: "{note}，{freq} Hz，播放",
    ctaTitle: "用耳朵认出这些音",
    ctaBody: "Absolute Pitch Trainer 教你不靠参考音，直接用耳朵辨认音高。每天几分钟，免费开始。",
    ctaButton: "在 App Store 下载",
  },
};
