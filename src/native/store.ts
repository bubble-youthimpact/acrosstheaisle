/** Everything the app remembers lives here, in Android's private app storage. Nothing in it leaves the phone. */
import { Preferences } from "@capacitor/preferences";
import { useSyncExternalStore } from "react";

import type { Lang } from "@/i18n/lang";
import type { Answer } from "@/lib/scoring";

export interface SavedResult {
  readonly id: string;
  readonly savedAt: number;
  readonly type: string;
  readonly leader: string;
  readonly percent: number;
  readonly search: { readonly t: string; readonly p: string; readonly l: string };
}

export interface QuizDraft {
  readonly stage: "personality" | "leadership";
  readonly selfType: string | null;
  readonly personality: ReadonlyArray<Answer>;
  readonly leadership: ReadonlyArray<Answer>;
  readonly pIndex: number;
  readonly lIndex: number;
}

export interface AppState {
  readonly lang: Lang;
  readonly favorites: ReadonlyArray<string>;
  readonly results: ReadonlyArray<SavedResult>;
  readonly draft: QuizDraft | null;
}

const KEY = "state-v1";
const MAX_RESULTS = 30;

let state: AppState = { lang: "en", favorites: [], results: [], draft: null };
const listeners = new Set<() => void>();
let writing: Promise<void> = Promise.resolve();

export function getState(): AppState {
  return state;
}

export function setState(change: Partial<AppState>): void {
  state = { ...state, ...change };
  const snapshot = JSON.stringify(state);
  // Queued so a slow write never lands after a newer one.
  writing = writing.then(() => Preferences.set({ key: KEY, value: snapshot })).catch(() => {});
  listeners.forEach((listener) => {
    listener();
  });
}

export async function loadStore(): Promise<void> {
  const deviceLang: Lang = navigator.language.toLowerCase().startsWith("ko") ? "ko" : "en";
  try {
    const { value } = await Preferences.get({ key: KEY });
    const saved: Partial<AppState> = value === null ? {} : JSON.parse(value);
    state = { ...state, lang: deviceLang, ...saved };
  } catch {
    state = { ...state, lang: deviceLang };
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getState);
}

export function toggleFavorite(slug: string): boolean {
  const saved = state.favorites.includes(slug);
  setState({ favorites: saved ? state.favorites.filter((item) => item !== slug) : [slug, ...state.favorites] });
  return !saved;
}

export function saveResult(result: Omit<SavedResult, "id" | "savedAt">): void {
  const id = `${result.search.t}.${result.search.p}.${result.search.l}`;
  const rest = state.results.filter((item) => item.id !== id);
  setState({ results: [{ ...result, id, savedAt: Date.now() }, ...rest].slice(0, MAX_RESULTS) });
}

export function removeResult(id: string): void {
  setState({ results: state.results.filter((item) => item.id !== id) });
}
