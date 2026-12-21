import { isNative } from "@/native/platform";

/** The published address. VITE_SITE_URL is only for testing updates against a local copy. */
export const SITE_URL: string = import.meta.env["VITE_SITE_URL"] ?? "https://acrosstheaisle.app";

/** The word for where the reader is, so shared text reads "This site" on the web and "This app" on a phone. */
export const HERE = isNative ? { en: "app", ko: "앱은" } : { en: "site", ko: "사이트는" };
