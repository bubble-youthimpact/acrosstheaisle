export type Lang = "en" | "ko";

export const LANG_COOKIE = "lang";

export const LANGUAGES: ReadonlyArray<{ readonly code: Lang; readonly label: string }> = [
  { code: "en", label: "English" },
  { code: "ko", label: "한국어" },
];

export function parseLang(value: string | undefined): Lang {
  return value === "ko" ? "ko" : "en";
}

/**
 * Picks the text for the active language. English is the source; Korean sits next to it at the call site.
 * @param lang - Active language.
 * @param en - English text.
 * @param ko - Korean text.
 * @returns The text to show.
 */
export function pick(lang: Lang, en: string, ko: string): string {
  return lang === "ko" ? ko : en;
}
