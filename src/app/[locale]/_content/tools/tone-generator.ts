import type { Locale } from "../../_dictionaries/config";

/** UI strings of the tone generator. {x} are placeholders. */
export type ToneGeneratorStrings = {
  play: string;
  stop: string;
  tuningFork: string;
  tuningForkHint: string;
  readoutLabel: string;
  noteTitle: string;
  octaveTitle: string;
  octaveDown: string;
  octaveUp: string;
  refTitle: string;
  refDown: string;
  refUp: string;
  presets: string;
  freqTitle: string;
  freqSlider: string;
  /** Placeholders: {note}, {cents} (signed, e.g. +12). */
  nearest: string;
  inTune: string;
  waveTitle: string;
  sine: string;
  triangle: string;
  square: string;
  sawtooth: string;
  volume: string;
  safety: string;
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
};

export const TONE_GENERATOR_UI: Record<Locale, ToneGeneratorStrings> = {
  en: {
    play: "Play tone",
    stop: "Stop",
    tuningFork: "Tuning fork A4",
    tuningForkHint: "Plays A4 for 4 seconds",
    readoutLabel: "Current tone",
    noteTitle: "Note",
    octaveTitle: "Octave",
    octaveDown: "Octave down",
    octaveUp: "Octave up",
    refTitle: "Reference pitch A4 (Hz)",
    refDown: "Lower reference pitch by 1 Hz",
    refUp: "Raise reference pitch by 1 Hz",
    presets: "Presets",
    freqTitle: "Frequency (Hz)",
    freqSlider: "Frequency slider",
    nearest: "Nearest note: {note}, {cents} cents",
    inTune: "Nearest note: {note}, exactly in tune",
    waveTitle: "Waveform",
    sine: "Sine",
    triangle: "Triangle",
    square: "Square",
    sawtooth: "Sawtooth",
    volume: "Volume",
    safety: "Start quietly and turn up slowly, especially with headphones. Loud tones can damage your hearing.",
    ctaTitle: "Want to recognise notes without a reference tone?",
    ctaBody:
      "Absolute Pitch Trainer trains you to name notes by ear, with short daily exercises on your iPhone.",
    ctaButton: "Download on the App Store",
  },
  de: {
    play: "Ton abspielen",
    stop: "Stopp",
    tuningFork: "Stimmgabel A4",
    tuningForkHint: "Spielt A4 für 4 Sekunden",
    readoutLabel: "Aktueller Ton",
    noteTitle: "Note",
    octaveTitle: "Oktave",
    octaveDown: "Oktave tiefer",
    octaveUp: "Oktave höher",
    refTitle: "Kammerton A4 (Hz)",
    refDown: "Kammerton um 1 Hz senken",
    refUp: "Kammerton um 1 Hz erhöhen",
    presets: "Voreinstellungen",
    freqTitle: "Frequenz (Hz)",
    freqSlider: "Frequenz-Regler",
    nearest: "Nächste Note: {note}, {cents} Cent",
    inTune: "Nächste Note: {note}, genau gestimmt",
    waveTitle: "Wellenform",
    sine: "Sinus",
    triangle: "Dreieck",
    square: "Rechteck",
    sawtooth: "Sägezahn",
    volume: "Lautstärke",
    safety: "Fang leise an und dreh langsam auf, besonders mit Kopfhörern. Laute Töne können dein Gehör schädigen.",
    ctaTitle: "Du willst Töne ohne Referenzton erkennen?",
    ctaBody:
      "Absolute Pitch Trainer bringt dir mit kurzen täglichen Übungen auf dem iPhone bei, Töne nach Gehör zu benennen.",
    ctaButton: "Im App Store laden",
  },
  fr: {
    play: "Jouer la note",
    stop: "Arrêter",
    tuningFork: "Diapason La4",
    tuningForkHint: "Joue le La4 pendant 4 secondes",
    readoutLabel: "Note actuelle",
    noteTitle: "Note",
    octaveTitle: "Octave",
    octaveDown: "Octave plus grave",
    octaveUp: "Octave plus aiguë",
    refTitle: "Diapason de référence La4 (Hz)",
    refDown: "Baisser le La de 1 Hz",
    refUp: "Monter le La de 1 Hz",
    presets: "Préréglages",
    freqTitle: "Fréquence (Hz)",
    freqSlider: "Curseur de fréquence",
    nearest: "Note la plus proche : {note}, {cents} cents",
    inTune: "Note la plus proche : {note}, parfaitement juste",
    waveTitle: "Forme d’onde",
    sine: "Sinus",
    triangle: "Triangle",
    square: "Carré",
    sawtooth: "Dent de scie",
    volume: "Volume",
    safety: "Commence doucement et monte le volume progressivement, surtout au casque. Les sons forts peuvent abîmer l’audition.",
    ctaTitle: "Envie de reconnaître les notes sans note de référence ?",
    ctaBody:
      "Absolute Pitch Trainer t’apprend à nommer les notes à l’oreille, avec de courts exercices quotidiens sur ton iPhone.",
    ctaButton: "Télécharger dans l’App Store",
  },
  es: {
    play: "Reproducir tono",
    stop: "Detener",
    tuningFork: "Diapasón La4",
    tuningForkHint: "Suena el La4 durante 4 segundos",
    readoutLabel: "Tono actual",
    noteTitle: "Nota",
    octaveTitle: "Octava",
    octaveDown: "Bajar una octava",
    octaveUp: "Subir una octava",
    refTitle: "Afinación de referencia La4 (Hz)",
    refDown: "Bajar la referencia 1 Hz",
    refUp: "Subir la referencia 1 Hz",
    presets: "Ajustes rápidos",
    freqTitle: "Frecuencia (Hz)",
    freqSlider: "Control de frecuencia",
    nearest: "Nota más cercana: {note}, {cents} cents",
    inTune: "Nota más cercana: {note}, afinación exacta",
    waveTitle: "Forma de onda",
    sine: "Sinusoidal",
    triangle: "Triangular",
    square: "Cuadrada",
    sawtooth: "Diente de sierra",
    volume: "Volumen",
    safety: "Empieza con volumen bajo y súbelo poco a poco, sobre todo con auriculares. Los sonidos fuertes pueden dañar el oído.",
    ctaTitle: "¿Quieres reconocer notas sin un tono de referencia?",
    ctaBody:
      "Absolute Pitch Trainer te entrena para nombrar notas de oído, con ejercicios diarios cortos en tu iPhone.",
    ctaButton: "Descargar en el App Store",
  },
  ja: {
    play: "音を鳴らす",
    stop: "停止",
    tuningFork: "音叉 ラ4",
    tuningForkHint: "ラ4を4秒間鳴らします",
    readoutLabel: "現在の音",
    noteTitle: "音名",
    octaveTitle: "オクターブ",
    octaveDown: "1オクターブ下げる",
    octaveUp: "1オクターブ上げる",
    refTitle: "基準音 ラ4（Hz）",
    refDown: "基準音を1 Hz下げる",
    refUp: "基準音を1 Hz上げる",
    presets: "プリセット",
    freqTitle: "周波数（Hz）",
    freqSlider: "周波数スライダー",
    nearest: "最も近い音：{note}、{cents} セント",
    inTune: "最も近い音：{note}、ぴったり合っています",
    waveTitle: "波形",
    sine: "正弦波",
    triangle: "三角波",
    square: "矩形波",
    sawtooth: "のこぎり波",
    volume: "音量",
    safety: "最初は小さな音量で、少しずつ上げてください。特にヘッドホンでは注意が必要です。大きな音は聴力を傷めることがあります。",
    ctaTitle: "基準音なしで音を聞き分けたいですか？",
    ctaBody: "Absolute Pitch Trainer は、iPhoneでの毎日の短い練習で、音を耳だけで当てる力を鍛えます。",
    ctaButton: "App Store でダウンロード",
  },
  "zh-Hans": {
    play: "播放音调",
    stop: "停止",
    tuningFork: "音叉 A4",
    tuningForkHint: "播放 A4，持续 4 秒",
    readoutLabel: "当前音",
    noteTitle: "音名",
    octaveTitle: "八度",
    octaveDown: "降低一个八度",
    octaveUp: "升高一个八度",
    refTitle: "标准音 A4（Hz）",
    refDown: "标准音降低 1 Hz",
    refUp: "标准音升高 1 Hz",
    presets: "预设",
    freqTitle: "频率（Hz）",
    freqSlider: "频率滑块",
    nearest: "最接近的音：{note}，{cents} 音分",
    inTune: "最接近的音：{note}，音准完全一致",
    waveTitle: "波形",
    sine: "正弦波",
    triangle: "三角波",
    square: "方波",
    sawtooth: "锯齿波",
    volume: "音量",
    safety: "请先用小音量，再慢慢调大，戴耳机时尤其要注意。过大的声音可能损伤听力。",
    ctaTitle: "想在没有参考音的情况下听出音高吗？",
    ctaBody: "Absolute Pitch Trainer 通过 iPhone 上每天的简短练习，训练你凭耳朵说出音名。",
    ctaButton: "在 App Store 下载",
  },
};
