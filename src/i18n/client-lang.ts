import type { Lang } from "./lang";

import { setState } from "@/native/store";

/** Saves the language and switches every page to it. */
export function rememberLang(lang: Lang): void {
  setState({ lang });
}
