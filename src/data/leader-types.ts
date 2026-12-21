/** Historical leader profiles. Facts are drawn from the listed references; MBTI and style fields are illustrative interpretations. */

export type Region = "Africa" | "Americas" | "Asia" | "Europe" | "Oceania" | "Middle East";
export type Period = "Before 1900" | "1900–1945" | "1945–1990" | "1990–present";
export type LeadershipStyle =
  | "Reconciler"
  | "Wartime leader"
  | "Reformer"
  | "Nation-builder"
  | "Consensus-builder"
  | "Moral campaigner"
  | "Developmental state"
  | "Crisis manager"
  | "Centraliser"
  | "Liberation leader";

/** "A" or "B" for each of the 10 leadership questions, in order. */
export type Stance = "A" | "B";

export interface Reference {
  readonly title: string;
  readonly url: string;
}

export interface TimelineEvent {
  readonly year: string;
  readonly event: string;
}

export interface Leader {
  readonly slug: string;
  readonly name: string;
  readonly country: string;
  readonly region: Region;
  readonly period: Period;
  readonly office: string;
  readonly yearsInOffice: string;
  readonly lived: string;
  readonly portrait: string;
  readonly portraitCredit: string;
  readonly styles: ReadonlyArray<LeadershipStyle>;
  readonly summary: string;
  readonly biography: string;
  readonly background: string;
  readonly achievements: ReadonlyArray<string>;
  readonly criticisms: ReadonlyArray<string>;
  readonly approach: string;
  readonly timeline: ReadonlyArray<TimelineEvent>;
  readonly references: ReadonlyArray<Reference>;
  readonly illustrativeType: string;
  readonly typeNote: string;
  readonly stances: string;
  readonly lastReviewed: string;
}

export function commons(file: string): string {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=640`;
}

export function wiki(title: string, path: string): Reference {
  return { title: `${title}: encyclopedia overview (Wikipedia)`, url: `https://en.wikipedia.org/wiki/${path}` };
}

export interface ProfileInput {
  readonly slug: string;
  readonly name: string;
  readonly country: string;
  readonly region: Region;
  readonly period: Period;
  readonly office: string;
  readonly years: string;
  readonly lived: string;
  /** File name on Wikimedia Commons. */
  readonly file: string;
  readonly license: string;
  readonly styles: ReadonlyArray<LeadershipStyle>;
  readonly summary: string;
  readonly biography: string;
  readonly background: string;
  readonly achievements: ReadonlyArray<string>;
  readonly criticisms: ReadonlyArray<string>;
  readonly approach: string;
  readonly timeline: ReadonlyArray<readonly [string, string]>;
  /** Article path on English Wikipedia. */
  readonly wikiPath: string;
  readonly extraReferences?: ReadonlyArray<Reference>;
  readonly type: string;
  readonly stances: string;
}

/**
 * Builds a full profile from the compact form used for leaders added in December 2026.
 * @param input - Compact profile fields.
 * @returns The leader profile.
 */
export function profile(input: ProfileInput): Leader {
  return {
    slug: input.slug,
    name: input.name,
    country: input.country,
    region: input.region,
    period: input.period,
    office: input.office,
    yearsInOffice: input.years,
    lived: input.lived,
    portrait: commons(input.file),
    portraitCredit: `${input.name}. Wikimedia Commons (${input.license}).`,
    styles: input.styles,
    summary: input.summary,
    biography: input.biography,
    background: input.background,
    achievements: input.achievements,
    criticisms: input.criticisms,
    approach: input.approach,
    timeline: input.timeline.map(([year, event]) => ({ year, event })),
    references: [...(input.extraReferences ?? []), wiki(input.name, input.wikiPath)],
    illustrativeType: input.type,
    typeNote: `An illustrative label based on public descriptions of ${input.name}'s leadership style. ${input.name} never published a personality type assessment, so treat it as speculation.`,
    stances: input.stances,
    lastReviewed: "19 December 2026",
  };
}
