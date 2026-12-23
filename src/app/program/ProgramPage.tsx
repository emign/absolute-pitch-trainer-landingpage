import Link from "next/link";

const APP_STORE =
  "https://apps.apple.com/app/apple-store/id6762354184?pt=117720297&ct=book&mt=8";

/// Shown when a QR code from the book is scanned on a device without the app
/// (or inside an in-app browser). With the app installed, iOS opens the app.
export function ProgramPage({ title, text, path }: { title: string; text: string; path: string }) {
  return (
    <main className="mx-auto max-w-2xl px-5 sm:px-8 pt-12 sm:pt-16 pb-24 text-[var(--color-text)]">
      <p className="text-sm text-[var(--color-text-muted)]">The Program · Absolute Pitch Trainer</p>
      <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
      <p className="mt-4 text-lg leading-relaxed">{text}</p>

      <p className="mt-8 leading-relaxed">
        This exercise runs in the Absolute Pitch Trainer app for iPhone and iPad. Install the app, then scan the code
        in the book again.
      </p>
      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <a
          href={APP_STORE}
          className="inline-flex justify-center rounded-full bg-[var(--color-primary)] px-6 py-3 font-semibold text-black"
        >
          Get the app
        </a>
        <a
          href={`aptrainer://${path}`}
          className="inline-flex justify-center rounded-full border border-[var(--color-rule)] px-6 py-3 font-semibold"
        >
          I have the app, open it
        </a>
      </div>
      <p className="mt-4 text-sm text-[var(--color-text-muted)]">
        If nothing opens, update the app first: The Program needs version 2.1 or later.
      </p>
      <p className="mt-8 leading-relaxed">
        <strong>No iPhone or iPad?</strong>{" "}
        The app is not available for Android. Use the &ldquo;Without the app&rdquo; boxes in the book: they give you every exercise as a piano version.
      </p>

      <p className="mt-10 border-t border-[var(--color-rule)] pt-6 text-sm leading-relaxed text-[var(--color-text-muted)]">
        The three big tests, stages 1 to 3 and the first note of the day are free. Stages 4 to 12 are part of Premium, a
        one-time purchase.
      </p>
      <p className="mt-6 text-sm">
        <Link href="/en" className="underline underline-offset-2">
          About the app
        </Link>{" "}
        ·{" "}
        <Link href="/support" className="underline underline-offset-2">
          Support
        </Link>
      </p>
    </main>
  );
}
