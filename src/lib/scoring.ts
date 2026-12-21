import type { Dimension } from "@/data/questions";
import type { Leader } from "@/data/leaders";

import { LEADERSHIP_QUESTIONS, PERSONALITY_QUESTIONS } from "@/data/questions";
import { typeInfo } from "@/data/mbti";

/** One answer per question: "A", "B" or "-" for skipped. */
export type Answer = "A" | "B" | "-";

const DIMENSIONS: ReadonlyArray<Dimension> = ["EI", "SN", "TF", "JP"];

export interface DimensionScore {
  readonly dimension: Dimension;
  readonly first: string;
  readonly second: string;
  readonly firstCount: number;
  readonly secondCount: number;
  readonly answered: number;
  /** Share of answered questions that chose the first letter, 0–100. 50 when none answered. */
  readonly firstPercent: number;
  readonly letter: string;
  /** False when the dimension was tied or fully skipped, so the letter is a default. */
  readonly decided: boolean;
}

export interface PersonalityResult {
  readonly type: string;
  readonly dimensions: ReadonlyArray<DimensionScore>;
  readonly answered: number;
  readonly skipped: number;
}

export function parseAnswers(raw: string, length: number): Array<Answer> {
  const out: Array<Answer> = [];
  for (let index = 0; index < length; index += 1) {
    const char = raw.charAt(index).toUpperCase();
    out.push(char === "A" || char === "B" ? char : "-");
  }
  return out;
}

export function encodeAnswers(answers: ReadonlyArray<Answer>): string {
  return answers.join("");
}

/**
 * Majority letter per dimension over answered questions; a tie or no answers falls back to the first letter and is flagged undecided.
 * @param answers - The 12 personality answers in question order.
 * @returns The type and per-dimension counts.
 */
export function scorePersonality(answers: ReadonlyArray<Answer>): PersonalityResult {
  const dimensions = DIMENSIONS.map((dimension): DimensionScore => {
    const first = dimension.charAt(0);
    const second = dimension.charAt(1);
    let firstCount = 0;
    let secondCount = 0;
    PERSONALITY_QUESTIONS.forEach((question, index) => {
      if (question.dimension !== dimension) {
        return;
      }
      const answer = answers[index] ?? "-";
      if (answer === "A") {
        firstCount += 1;
      } else if (answer === "B") {
        secondCount += 1;
      }
    });
    const answered = firstCount + secondCount;
    const firstPercent = answered === 0 ? 50 : Math.round((firstCount / answered) * 100);
    const decided = firstCount !== secondCount;
    const letter = secondCount > firstCount ? second : first;
    return { dimension, first, second, firstCount, secondCount, answered, firstPercent, letter, decided };
  });
  const answered = answers.filter((answer) => answer !== "-").length;
  return {
    type: dimensions.map((score) => score.letter).join(""),
    dimensions,
    answered,
    skipped: PERSONALITY_QUESTIONS.length - answered,
  };
}

export function isValidType(code: string): boolean {
  return typeInfo(code) !== undefined;
}

export interface QuestionComparison {
  readonly questionId: string;
  readonly theme: string;
  readonly user: Answer;
  readonly leader: "A" | "B";
  readonly agrees: boolean;
}

export interface LeaderMatch {
  readonly leader: Leader;
  readonly matched: number;
  readonly answered: number;
  /** matched / answered as 0–100; 0 when nothing answered. */
  readonly percent: number;
  /** Letters shared with the leader's illustrative type; a tie-breaker only. */
  readonly sharedLetters: number;
  readonly comparisons: ReadonlyArray<QuestionComparison>;
}

function stanceAt(leader: Leader, index: number): "A" | "B" {
  return leader.stances.charAt(index) === "B" ? "B" : "A";
}

export function sharedLetters(a: string, b: string): number {
  let count = 0;
  for (let index = 0; index < 4; index += 1) {
    if (a.charAt(index) === b.charAt(index)) {
      count += 1;
    }
  }
  return count;
}

/**
 * Leadership agreement on answered questions only; skipped questions are excluded from both sides of the ratio.
 * @param leader - The leader to compare against.
 * @param leadership - The 10 leadership answers in question order.
 * @param type - The user's personality type, used only for the tie-breaker.
 * @returns The match with per-question comparisons.
 */
export function matchLeader(leader: Leader, leadership: ReadonlyArray<Answer>, type: string): LeaderMatch {
  const comparisons = LEADERSHIP_QUESTIONS.map((question, index): QuestionComparison => {
    const user = leadership[index] ?? "-";
    const stance = stanceAt(leader, index);
    return { questionId: question.id, theme: question.theme, user, leader: stance, agrees: user === stance };
  });
  const answered = comparisons.filter((item) => item.user !== "-").length;
  const matched = comparisons.filter((item) => item.agrees).length;
  return {
    leader,
    matched,
    answered,
    percent: answered === 0 ? 0 : Math.round((matched / answered) * 100),
    sharedLetters: sharedLetters(type, leader.illustrativeType),
    comparisons,
  };
}

/**
 * Ranked by leadership agreement, then by shared type letters, then alphabetically for a stable order.
 * @param leaders - Leaders to rank.
 * @param leadership - The 10 leadership answers.
 * @param type - The user's personality type.
 * @returns Matches, best first.
 */
export function rankLeaders(leaders: ReadonlyArray<Leader>, leadership: ReadonlyArray<Answer>, type: string): Array<LeaderMatch> {
  return leaders
    .map((leader) => matchLeader(leader, leadership, type))
    .toSorted(
      (left, right) =>
        right.matched - left.matched ||
        right.sharedLetters - left.sharedLetters ||
        left.leader.name.localeCompare(right.leader.name),
    );
}
