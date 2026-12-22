/// Targets of the QR codes printed in the book "Absolute Pitch After
/// Childhood". The paths are in print: never rename or remove one. They match
/// DeepLinkRouter in the iOS app.
export const TARGETS = {
  "starting-test": { title: "Starting test", text: "36 single notes, no feedback. Take it before week 1." },
  "midpoint-test": { title: "Midpoint test", text: "The same 36-note test again, in week 5." },
  "final-test": { title: "Final test", text: "The same 36-note test after week 10, and once a month after that." },
  "first-note": { title: "First note of the day", text: "One note, once a day, before you have heard anything else." },
  learn: { title: "Learning round", text: "Twenty notes at your current stage, with feedback after each one." },
  test: { title: "Test round", text: "Twenty notes without feedback. 18 or more correct moves you up one stage." },
} as const;

export type Target = keyof typeof TARGETS;
