import type { Lang } from "@/i18n/lang";

interface MetaTag {
  readonly title?: string;
  readonly name?: string;
  readonly property?: string;
  readonly content?: string;
}

export interface PageHead {
  readonly meta: Array<MetaTag>;
}

/**
 * Builds the per-page title, description and social tags.
 * @param title - Page title without the site name.
 * @param description - One-sentence page summary.
 * @returns The head object for a route.
 */
export function pageMeta(title: string, description: string): PageHead {
  const full = `${title} · Across the Aisle`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

const SITE_NAME_KO = "Across the Aisle";

/**
 * Per-page head tags in the visitor's language.
 * @param lang - Active language.
 * @param en - English title and description.
 * @param ko - Korean title and description.
 * @returns The head object for a route.
 */
export function localMeta(lang: Lang, en: readonly [string, string], ko: readonly [string, string]): PageHead {
  if (lang !== "ko") {
    return pageMeta(en[0], en[1]);
  }
  const full = `${ko[0]} · ${SITE_NAME_KO}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: ko[1] },
      { property: "og:title", content: full },
      { property: "og:description", content: ko[1] },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
