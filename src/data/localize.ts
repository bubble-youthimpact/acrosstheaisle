/** Picks the visitor's language for leader profiles, questions and filter labels. English values stay the stored keys. */
import type { Lang } from "@/i18n/lang";

import type { Leader } from "./leader-types";
import type { LeaderTranslation } from "./leaders-ko";
import type { LeadershipQuestion, PersonalityQuestion } from "./questions";
import type { LeadershipQuestionText, PersonalityQuestionText } from "./questions-ko";

import { LEADERS } from "./leaders";
import { AFRICA_LEADERS_KO } from "./leaders-africa-ko";
import { FOUNDING_LEADERS_KO } from "./leaders-ko";
import { WORLD_LEADERS_KO } from "./leaders-world-ko";
import { LEADERSHIP_QUESTIONS, PERSONALITY_QUESTIONS } from "./questions";
import { LEADERSHIP_QUESTIONS_KO, PERSONALITY_QUESTIONS_KO } from "./questions-ko";

const LEADERS_KO = new Map<string, LeaderTranslation>(
  Object.entries({ ...FOUNDING_LEADERS_KO, ...AFRICA_LEADERS_KO, ...WORLD_LEADERS_KO }),
);
const PERSONALITY_KO = new Map<string, PersonalityQuestionText>(Object.entries(PERSONALITY_QUESTIONS_KO));
const LEADERSHIP_KO = new Map<string, LeadershipQuestionText>(Object.entries(LEADERSHIP_QUESTIONS_KO));

/**
 * Korean text for one leader.
 * @param slug - Leader slug.
 * @returns The translation, or undefined when none exists.
 */
export function leaderTranslation(slug: string): LeaderTranslation | undefined {
  return LEADERS_KO.get(slug);
}

const LABELS_KO = new Map<string, string>(Object.entries({
  Africa: "아프리카",
  Americas: "아메리카",
  Asia: "아시아",
  Europe: "유럽",
  "Middle East": "중동",
  Oceania: "오세아니아",
  "Before 1900": "1900년 이전",
  "1990–present": "1990–현재",
  Reconciler: "화해 추구형",
  "Wartime leader": "전시 지도자",
  Reformer: "개혁가",
  "Nation-builder": "국가 건설자",
  "Consensus-builder": "합의 형성형",
  "Moral campaigner": "도덕적 운동가",
  "Developmental state": "개발 국가형",
  "Crisis manager": "위기 관리자",
  Centraliser: "중앙집권형",
  "Liberation leader": "독립·해방 지도자",
}));

const LICENSES_KO = new Map<string, string>([
  ["public domain", "퍼블릭 도메인"],
  ["copyrighted free use", "자유 이용 저작물"],
]);

const MONTHS: ReadonlyArray<string> = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * Label for a region, period or leadership style.
 * @param value - The English value used in the data.
 * @param lang - Active language.
 * @returns The label to show.
 */
export function label(value: string, lang: Lang): string {
  return lang === "ko" ? (LABELS_KO.get(value) ?? value) : value;
}

function koreanDate(english: string): string {
  const [day, month, year] = english.split(" ");
  const monthNumber = month === undefined ? 0 : MONTHS.indexOf(month) + 1;
  if (day === undefined || year === undefined || monthNumber === 0) {
    return english;
  }
  return `${year}년 ${monthNumber}월 ${day}일`;
}

function koreanCredit(leader: Leader, name: string): string {
  const license = /\(([^)]+)\)\.$/u.exec(leader.portraitCredit)?.[1];
  if (license === undefined) {
    return `${name}. 위키미디어 공용.`;
  }
  return `${name}. 위키미디어 공용 (${LICENSES_KO.get(license) ?? license}).`;
}

/**
 * Returns the profile in the visitor's language. Slug, dates, stances and references are never translated.
 * @param leader - The English profile.
 * @param lang - Active language.
 * @returns The profile to show.
 */
export function localizeLeader(leader: Leader, lang: Lang): Leader {
  const text = lang === "ko" ? LEADERS_KO.get(leader.slug) : undefined;
  if (text === undefined) {
    return leader;
  }
  return {
    ...leader,
    name: text.name,
    country: text.country,
    office: text.office,
    yearsInOffice: text.years ?? leader.yearsInOffice,
    lived: text.lived ?? leader.lived,
    portraitCredit: text.credit ?? koreanCredit(leader, text.name),
    summary: text.summary,
    biography: text.biography,
    background: text.background,
    achievements: text.achievements,
    criticisms: text.criticisms,
    approach: text.approach,
    timeline: leader.timeline.map((item, index) => ({ year: item.year, event: text.timeline[index] ?? item.event })),
    typeNote:
      text.typeNote ??
      `${text.name}의 리더십 방식에 대한 공개된 평가를 바탕으로 한 예시적 분류입니다. 본인이 성격 유형 검사 결과를 공개한 적이 없으므로 추측으로 보아야 합니다.`,
    lastReviewed: koreanDate(leader.lastReviewed),
  };
}

export function localizedLeaders(lang: Lang): ReadonlyArray<Leader> {
  return lang === "ko" ? LEADERS.map((leader) => localizeLeader(leader, lang)) : LEADERS;
}

export function personalityQuestions(lang: Lang): ReadonlyArray<PersonalityQuestion> {
  if (lang !== "ko") {
    return PERSONALITY_QUESTIONS;
  }
  return PERSONALITY_QUESTIONS.map((question) => {
    const text = PERSONALITY_KO.get(question.id);
    return text === undefined ? question : { id: question.id, dimension: question.dimension, prompt: text.prompt, a: text.a, b: text.b };
  });
}

export function leadershipQuestions(lang: Lang): ReadonlyArray<LeadershipQuestion> {
  if (lang !== "ko") {
    return LEADERSHIP_QUESTIONS;
  }
  return LEADERSHIP_QUESTIONS.map((question) => {
    const text = LEADERSHIP_KO.get(question.id);
    return text === undefined
      ? question
      : { id: question.id, theme: text.theme, prompt: text.prompt, a: text.a, b: text.b, aLabel: text.aLabel, bLabel: text.bLabel };
  });
}
