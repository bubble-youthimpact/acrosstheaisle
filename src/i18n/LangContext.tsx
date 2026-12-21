import { createContext, useCallback, useContext } from "react";

import type { Lang } from "./lang";

import { pick } from "./lang";

export const LangContext = createContext<Lang>("en");

export function useLang(): Lang {
  return useContext(LangContext);
}

export type Translate = (en: string, ko: string) => string;

/**
 * Returns a function that picks English or Korean text for the visitor's language.
 * @returns The translate function.
 */
export function useT(): Translate {
  const lang = useLang();
  return useCallback((en: string, ko: string) => pick(lang, en, ko), [lang]);
}
