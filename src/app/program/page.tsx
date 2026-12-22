import type { Metadata } from "next";
import { ProgramPage } from "./ProgramPage";

export const metadata: Metadata = {
  title: "The Program — Absolute Pitch Trainer",
  description: "The ten-week training from the book, in the app.",
  robots: { index: false, follow: true },
};

export default function Page() {
  return <ProgramPage title="The Program" text="The ten-week training from the book, one note at a time." path="program" />;
}
