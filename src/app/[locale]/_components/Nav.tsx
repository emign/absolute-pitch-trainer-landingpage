import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import PaletteSwitcher from "./PaletteSwitcher";
import PaletteIcon from "./PaletteIcon";
import { AppleIcon } from "./Icons";
import type { Locale } from "../_dictionaries/config";
import { WHO_DID_IT_URL } from "../_dictionaries/config";
import AppStoreLink from "./AppStoreLink";
import type { Dictionary } from "../_dictionaries/types";
import { NEW_LABEL } from "./gigSlides";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export default function Nav({ locale, dict }: Props) {
  return (
    <header className="gp-bar sticky top-0 z-40 backdrop-blur-md bg-[var(--color-bg)]/70 border-b border-[var(--color-rule)]/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2.5 group"
          aria-label="Absolute Pitch Trainer"
        >
          <span className="gp-logo relative h-9 w-9 rounded-xl overflow-hidden ring-1 ring-white/10 shadow-lg shadow-black/40">
            <PaletteIcon sizes="36px" priority className="object-cover" />
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
              Absolute Pitch
            </span>
            <span className="text-sm font-extrabold tracking-tight">
              Trainer
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Only where there is room; on phones the hero link and the teaser carry it. */}
          <a
            href={WHO_DID_IT_URL}
            hrefLang="en"
            className="hidden lg:inline-flex items-center gap-1.5 px-2 text-sm font-bold text-[var(--color-text)] hover:text-[var(--color-secondary)] transition"
          >
            <span aria-hidden className="text-[var(--color-secondary)]">▶</span>
            {dict.whoDidIt.navLink}
          </a>
          <PaletteSwitcher label={dict.footer.themeLabel} newLabel={NEW_LABEL[locale]} />
          <LanguageSwitcher current={locale} label={dict.footer.languageLabel} />
          <AppStoreLink
            className="gp-btn gp-btn--sm flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--color-primary-bright)] transition shadow-lg shadow-[var(--color-primary)]/30"
          >
            <AppleIcon size={18} />
            <span className="hidden sm:inline">{dict.nav.download}</span>
            <span className="sm:hidden">{dict.nav.appStore}</span>
          </AppStoreLink>
        </div>
      </div>
    </header>
  );
}
