/** The 16 personality type names, used only as descriptive labels. */
import type { Lang } from "@/i18n/lang";

export interface TypeInfo {
  readonly name: string;
  readonly blurb: string;
}

export const MBTI_TYPES = {
  INTJ: { name: "The Strategist", blurb: "Independent, long-range planner who values competence." },
  INTP: { name: "The Analyst", blurb: "Curious, logical thinker who enjoys ideas and systems." },
  ENTJ: { name: "The Commander", blurb: "Decisive organiser who drives toward goals." },
  ENTP: { name: "The Debater", blurb: "Inventive, quick-witted challenger of assumptions." },
  INFJ: { name: "The Advocate", blurb: "Insightful idealist focused on meaning and people." },
  INFP: { name: "The Mediator", blurb: "Values-driven, reflective and empathetic." },
  ENFJ: { name: "The Protagonist", blurb: "Warm, persuasive leader who rallies others." },
  ENFP: { name: "The Campaigner", blurb: "Enthusiastic, imaginative and people-oriented." },
  ISTJ: { name: "The Logistician", blurb: "Dependable, methodical and duty-focused." },
  ISFJ: { name: "The Defender", blurb: "Loyal, caring and attentive to detail." },
  ESTJ: { name: "The Executive", blurb: "Practical administrator who values order." },
  ESFJ: { name: "The Consul", blurb: "Sociable, supportive community builder." },
  ISTP: { name: "The Virtuoso", blurb: "Hands-on, calm problem-solver." },
  ISFP: { name: "The Adventurer", blurb: "Gentle, flexible and present-focused." },
  ESTP: { name: "The Entrepreneur", blurb: "Energetic, pragmatic risk-taker." },
  ESFP: { name: "The Entertainer", blurb: "Spontaneous, lively and generous." },
} satisfies Readonly<Record<string, TypeInfo>>;

const MBTI_TYPES_KO = {
  INTJ: { name: "전략가", blurb: "독립적이고 멀리 내다보며 계획하고, 유능함을 중시합니다." },
  INTP: { name: "분석가", blurb: "호기심 많고 논리적이며, 아이디어와 체계를 즐깁니다." },
  ENTJ: { name: "통솔자", blurb: "결단력 있게 조직을 이끌며 목표를 향해 나아갑니다." },
  ENTP: { name: "변론가", blurb: "창의적이고 재치 있으며, 당연하게 여기는 생각에 도전합니다." },
  INFJ: { name: "옹호자", blurb: "통찰력 있는 이상주의자로, 의미와 사람에 집중합니다." },
  INFP: { name: "중재자", blurb: "가치를 중시하고 사려 깊으며 공감을 잘합니다." },
  ENFJ: { name: "선도자", blurb: "따뜻하고 설득력 있게 사람들을 하나로 모읍니다." },
  ENFP: { name: "활동가", blurb: "열정적이고 상상력이 풍부하며 사람을 좋아합니다." },
  ISTJ: { name: "현실주의자", blurb: "믿음직하고 체계적이며 책임을 중시합니다." },
  ISFJ: { name: "수호자", blurb: "충실하고 배려심 깊으며 세부 사항에 주의를 기울입니다." },
  ESTJ: { name: "경영자", blurb: "질서를 중시하는 실용적인 관리자입니다." },
  ESFJ: { name: "집정관", blurb: "사교적이고 남을 도우며 공동체를 가꿉니다." },
  ISTP: { name: "장인", blurb: "직접 해 보며 침착하게 문제를 해결합니다." },
  ISFP: { name: "모험가", blurb: "온화하고 유연하며 현재에 집중합니다." },
  ESTP: { name: "사업가", blurb: "활기차고 실용적이며 위험을 감수합니다." },
  ESFP: { name: "연예인", blurb: "즉흥적이고 생기 넘치며 너그럽습니다." },
} satisfies Readonly<Record<string, TypeInfo>>;

/**
 * Looks up the descriptive label for an MBTI code.
 * @param code - Four-letter MBTI code.
 * @param lang - Language of the label; English by default.
 * @returns The label, or undefined for an unknown code.
 */
export function typeInfo(code: string, lang: Lang = "en"): TypeInfo | undefined {
  return Object.entries(lang === "ko" ? MBTI_TYPES_KO : MBTI_TYPES).find(([key]) => key === code)?.[1];
}

export const MBTI_CODES: ReadonlyArray<string> = Object.keys(MBTI_TYPES);

export function typeName(code: string, lang: Lang = "en"): string {
  return typeInfo(code, lang)?.name ?? (lang === "ko" ? "알 수 없는 유형" : "Unknown type");
}
