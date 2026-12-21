import { describe, expect, it } from "vitest";

import type { Leader } from "@/data/leaders";

import { LEADERS } from "@/data/leaders";
import { leaderTranslation, localizeLeader } from "@/data/localize";
import { matchLeader, parseAnswers, rankLeaders, scorePersonality } from "@/lib/scoring";

function leader(slug: string): Leader {
  const found = LEADERS.find((item) => item.slug === slug);
  if (found === undefined) {
    throw new Error(`missing ${slug}`);
  }
  return found;
}

describe("personality scoring", () => {
  it("takes the majority letter in each dimension", () => {
    // Order of dimensions per question: EI SN TF JP repeating.
    const result = scorePersonality(parseAnswers("BBAABBAABBAA", 12));
    expect(result.type).toBe("INTJ");
    expect(result.dimensions.every((score) => score.decided)).toBe(true);
  });

  it("ignores skipped answers and flags a tied or empty dimension as undecided", () => {
    const result = scorePersonality(parseAnswers("AB--BA------", 12));
    const ei = result.dimensions[0];
    expect(ei?.answered).toBe(2);
    expect(ei?.decided).toBe(false);
    const tf = result.dimensions[2];
    expect(tf?.answered).toBe(0);
    expect(tf?.firstPercent).toBe(50);
    expect(result.skipped).toBe(8);
  });
});

describe("leader matching", () => {
  it("scores agreement only over answered leadership questions", () => {
    const match = matchLeader(leader("nelson-mandela"), parseAnswers("AAAAA-----", 10), "INFJ");
    expect(match.answered).toBe(5);
    expect(match.matched).toBe(5);
    expect(match.percent).toBe(100);
  });

  it("returns 0% instead of dividing by zero when every question is skipped", () => {
    const match = matchLeader(leader("nelson-mandela"), parseAnswers("", 10), "INFJ");
    expect(match.percent).toBe(0);
  });

  it("ranks the closest leadership profile first", () => {
    const ranked = rankLeaders(LEADERS, parseAnswers("BBBBABBBBA", 10), "ENTJ");
    expect(ranked[0]?.leader.slug).toBe("mustafa-kemal-ataturk");
  });

  it("uses shared type letters only to break ties", () => {
    const ranked = rankLeaders(LEADERS, parseAnswers("AAAAAAAAAA", 10), "INFJ");
    expect(ranked[0]?.leader.slug).toBe("nelson-mandela");
  });
});

describe("Korean leader text", () => {
  it.each(LEADERS.map((item) => [item.slug, item] as const))("covers every part of %s", (slug, english) => {
    const korean = leaderTranslation(slug);
    expect(korean).toBeDefined();
    expect(korean?.achievements).toHaveLength(english.achievements.length);
    expect(korean?.criticisms).toHaveLength(english.criticisms.length);
    expect(korean?.timeline).toHaveLength(english.timeline.length);
  });

  it("keeps slugs unique and stances complete", () => {
    expect(new Set(LEADERS.map((item) => item.slug)).size).toBe(LEADERS.length);
    expect(LEADERS.every((item) => /^[AB]{10}$/u.test(item.stances))).toBe(true);
  });

  it("ranks leaders the same way in both languages", () => {
    const korean = localizeLeader(leader("nelson-mandela"), "ko");
    expect(korean.name).toBe("넬슨 만델라");
    expect(korean.stances).toBe(leader("nelson-mandela").stances);
  });
});
