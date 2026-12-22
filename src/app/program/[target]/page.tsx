import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgramPage } from "../ProgramPage";
import { TARGETS, type Target } from "../targets";

type Props = { params: Promise<{ target: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(TARGETS).map((target) => ({ target }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { target } = await params;
  const t = TARGETS[target as Target];
  return { title: `${t?.title ?? "The Program"} — Absolute Pitch Trainer`, robots: { index: false, follow: true } };
}

export default async function Page({ params }: Props) {
  const { target } = await params;
  if (!Object.hasOwn(TARGETS, target)) notFound();
  const t = TARGETS[target as Target];
  return <ProgramPage title={t.title} text={t.text} path={`program/${target}`} />;
}
