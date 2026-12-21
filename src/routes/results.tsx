import { z } from "zod";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Link2, RotateCcw, Share2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import type { LeadershipQuestion } from "@/data/questions";
import type { Translate } from "@/i18n/LangContext";
import type { LeaderMatch } from "@/lib/scoring";

import { NeutralityNote } from "@/components/site/Neutrality";
import { Portrait } from "@/components/site/Portrait";
import { Button } from "@/components/ui/button";
import { LEADERS } from "@/data/leaders";
import { label, leadershipQuestions, localizeLeader } from "@/data/localize";
import { typeInfo, typeName } from "@/data/mbti";
import { LEADERSHIP_QUESTIONS, PERSONALITY_QUESTIONS } from "@/data/questions";
import { useLang, useT } from "@/i18n/LangContext";
import { isValidType, parseAnswers, rankLeaders, scorePersonality } from "@/lib/scoring";
import { localMeta } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { shareImage } from "@/native/files";
import { isNative } from "@/native/shell";
import { saveResult } from "@/native/store";

const searchSchema = z.object({
  t: z.string().default(""),
  p: z.string().default(""),
  l: z.string().default(""),
});

export const Route = createFileRoute("/results")({
  validateSearch: searchSchema,
  head: ({ match }) =>
    localMeta(
      match.context.lang,
      ["Your results", "Your personality type, leadership profile and closest historical leadership matches."],
      ["나의 결과", "나의 성격 유형, 리더십 성향, 그리고 가장 가까운 역사 속 지도자."],
    ),
  component: Results,
});

const DIMENSION_NAMES = {
  EI: ["Extraversion · Introversion", "외향 · 내향"],
  SN: ["Sensing · Intuition", "감각 · 직관"],
  TF: ["Thinking · Feeling", "사고 · 감정"],
  JP: ["Judging · Perceiving", "판단 · 인식"],
} as const;

type Questions = ReadonlyArray<LeadershipQuestion>;

function optionLabel(questions: Questions, questionId: string, answer: "A" | "B"): string {
  const question = questions.find((item) => item.id === questionId);
  if (question === undefined) {
    return "";
  }
  return answer === "A" ? question.aLabel : question.bLabel;
}

function themeOf(questions: Questions, questionId: string): string {
  return questions.find((item) => item.id === questionId)?.theme ?? "";
}

async function copyLink(t: Translate): Promise<void> {
  try {
    await navigator.clipboard.writeText(window.location.href);
    toast.success(t("Link copied. Anyone with it can see these results.", "링크를 복사했습니다. 링크가 있으면 누구나 이 결과를 볼 수 있습니다."));
  } catch {
    toast.error(t("Couldn't copy the link. Copy it from the address bar instead.", "링크를 복사하지 못했습니다. 주소창에서 직접 복사해 주세요."));
  }
}

function Results(): React.JSX.Element {
  const search = Route.useSearch();
  const t = useT();
  const lang = useLang();
  const questions = leadershipQuestions(lang);
  const cardRef = useRef<HTMLDivElement>(null);
  const selfSelected = isValidType(search.t.toUpperCase());
  const personality = scorePersonality(parseAnswers(search.p, PERSONALITY_QUESTIONS.length));
  const type = selfSelected ? search.t.toUpperCase() : personality.type;
  const typeKnown = selfSelected || personality.answered > 0;
  const leadership = parseAnswers(search.l, LEADERSHIP_QUESTIONS.length);
  const leadershipAnswered = leadership.filter((answer) => answer !== "-").length;
  // Ranked on the English profiles so the order is the same in every language.
  const ranked = rankLeaders(LEADERS, leadership, typeKnown ? type : "----");
  const top = ranked[0];
  const alternatives = ranked.slice(1, 3);

  const [sharing, setSharing] = useState(false);
  const { t: rawType, p, l } = search;
  const savedType = typeKnown ? type : "—";
  const topSlug = top?.leader.slug;
  const topPercent = top?.percent ?? 0;
  useEffect(() => {
    if (leadershipAnswered > 0 && topSlug !== undefined) {
      saveResult({ type: savedType, leader: topSlug, percent: topPercent, search: { t: rawType, p, l } });
    }
  }, [leadershipAnswered, savedType, topSlug, topPercent, rawType, p, l]);

  if (leadershipAnswered === 0 || top === undefined) {
    return (
      <section className="mx-auto max-w-2xl px-5 py-24 text-center">
        <h1 className="text-4xl font-semibold">{t("No leadership answers yet", "아직 리더십 답변이 없습니다")}</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          {t(
            "Leader matches are based on the 10 leadership questions. Answer at least one to see a match.",
            "지도자 매칭은 리더십 질문 10개를 기준으로 합니다. 매칭 결과를 보려면 하나 이상 답해 주세요.",
          )}
        </p>
        <Button asChild className="mt-8"><Link to="/quiz">{t("Take the assessment", "검사 시작하기")}</Link></Button>
      </section>
    );
  }

  const topLeader = localizeLeader(top.leader, lang);

  async function share(): Promise<void> {
    const node = cardRef.current;
    if (node === null) {
      return;
    }
    setSharing(true);
    try {
      const { toPng } = await import("html-to-image");
      const image = await toPng(node, { pixelRatio: 3 });
      await shareImage(
        image,
        `across-the-aisle-${typeKnown ? type : "result"}.png`,
        `${t(`My closest leadership match is ${topLeader.name}. Which historical leader do you lead like?`, `나와 가장 가까운 역사 속 지도자: ${topLeader.name}. 당신은 어떤 지도자와 닮았나요?`)} ${SITE_URL}`,
      );
    } catch {
      toast.error(t("Your card couldn't be shared. Please try again.", "카드를 공유하지 못했습니다. 다시 시도해 주세요."));
    }
    setSharing(false);
  }

  return (
    <>
      <section className="bg-navy-deep text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-14 app:max-md:py-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-soft">{t("Your results", "나의 결과")}</p>
          <h1 className="mt-3 text-4xl font-semibold md:text-5xl app:max-md:text-3xl">{t("Your leadership dashboard", "나의 리더십 대시보드")}</h1>
          <p className="mt-3 max-w-2xl text-primary-foreground/80">
            {t(
              "Your personality type and your leadership match are calculated separately. The match uses your leadership answers only.",
              "성격 유형과 지도자 매칭은 따로 계산됩니다. 매칭에는 리더십 답변만 사용합니다.",
            )}
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-2">
        <section aria-labelledby="type-heading" className="rounded-lg border border-border bg-card p-7 app:max-md:p-5 shadow-card">
          <p className="eyebrow">{t("1 · Personality type", "1 · 성격 유형")}</p>
          <h2 id="type-heading" className="mt-2 font-serif text-5xl font-semibold">{typeKnown ? type : t("Not determined", "알 수 없음")}</h2>
          {typeKnown && <p className="mt-1 text-lg text-muted-foreground">{typeName(type, lang)}: {typeInfo(type, lang)?.blurb}</p>}
          {selfSelected ? (
            <p className="mt-4 text-sm text-muted-foreground">{t("You selected this type yourself.", "이 유형은 직접 선택하셨습니다.")}</p>
          ) : (
            <div className="mt-6 space-y-4">
              {personality.dimensions.map((score) => (
                <div key={score.dimension}>
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="font-medium">{t(DIMENSION_NAMES[score.dimension][0], DIMENSION_NAMES[score.dimension][1])}</span>
                    <span className="text-muted-foreground">
                      {score.answered === 0 ? t("All skipped", "모두 건너뜀") : `${score.firstCount}–${score.secondCount}`}
                      {score.answered > 0 && !score.decided ? t(" · tie", " · 동점") : ""}
                    </span>
                  </div>
                  <div className="mt-1.5 flex h-2.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                    <div className="bg-primary" style={{ width: `${score.firstPercent}%` }} />
                    <div className="bg-accent" style={{ width: `${100 - score.firstPercent}%` }} />
                  </div>
                  <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                    <span>{score.first} {score.firstPercent}%</span>
                    <span>{score.second} {100 - score.firstPercent}%</span>
                  </div>
                </div>
              ))}
              {personality.dimensions.some((score) => !score.decided) && (
                <p className="text-sm text-muted-foreground">
                  {t(
                    "Where a pair was tied or skipped, the first letter is shown as a default. Treat that letter as uncertain.",
                    "동점이거나 건너뛴 쌍은 첫 번째 글자를 기본값으로 표시합니다. 그 글자는 불확실한 것으로 보세요.",
                  )}
                </p>
              )}
            </div>
          )}
        </section>

        <section aria-labelledby="lead-heading" className="rounded-lg border border-border bg-card p-7 app:max-md:p-5 shadow-card">
          <p className="eyebrow">{t("2 · Leadership preference profile", "2 · 리더십 선호 성향")}</p>
          <h2 id="lead-heading" className="mt-2 text-2xl font-semibold">{t("How you would govern", "내가 나라를 이끄는 방식")}</h2>
          <ul className="mt-5 divide-y divide-border">
            {questions.map((question, index) => {
              const answer = leadership[index] ?? "-";
              return (
                <li key={question.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-2.5 text-sm">
                  <span className="text-muted-foreground">{question.theme}</span>
                  <span className={answer === "-" ? "italic text-muted-foreground" : "font-medium"}>
                    {answer === "-" ? t("Skipped", "건너뜀") : optionLabel(questions, question.id, answer)}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <section className="mx-auto max-w-6xl px-5" aria-labelledby="match-heading">
        <p className="eyebrow">{t("3 · Closest historical leader match", "3 · 가장 가까운 역사 속 지도자")}</p>
        <h2 id="match-heading" className="sr-only">{t("Closest match", "가장 가까운 지도자")}</h2>
        <MatchFeature match={top} questions={questions} />

        <h3 className="mt-14 text-2xl font-semibold">{t("Two alternative matches", "다른 두 후보")}</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {alternatives.map((match) => (
            <MatchSummary key={match.leader.slug} match={match} questions={questions} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-6xl px-5" aria-labelledby="breakdown-heading">
        <h2 id="breakdown-heading" className="text-2xl font-semibold">{t("Scoring breakdown", "점수 계산 내역")}</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          {t(
            `Match score = leadership answers that agree with the leader's interpreted stance ÷ leadership questions you answered. You answered ${leadershipAnswered} of ${LEADERSHIP_QUESTIONS.length}; skipped questions are left out.`,
            `매칭 점수 = 지도자의 해석된 입장과 일치하는 리더십 답변 수 ÷ 내가 답한 리더십 질문 수. ${LEADERSHIP_QUESTIONS.length}개 중 ${leadershipAnswered}개에 답하셨습니다. 건너뛴 질문은 제외됩니다.`,
          )}
          {typeKnown && t(" Shared letters with a leader's illustrative personality type are used only to break ties.", " 지도자의 예시적 성격 유형과 겹치는 글자는 동점일 때만 사용합니다.")}{" "}
          <Link to="/about" className="font-medium text-accent underline">{t("Read the methodology", "방법론 읽기")}</Link>.
        </p>
        <div className="mt-6 overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="bg-secondary text-left">
              <tr>
                <th className="px-4 py-3 font-semibold">{t("Rank", "순위")}</th>
                <th className="px-4 py-3 font-semibold">{t("Leader", "지도자")}</th>
                <th className="px-4 py-3 font-semibold">{t("Agreed / answered", "일치 / 응답")}</th>
                <th className="px-4 py-3 font-semibold">{t("Score", "점수")}</th>
                <th className="px-4 py-3 font-semibold">{t("Shared type letters", "겹치는 유형 글자")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {ranked.map((match, index) => (
                <tr key={match.leader.slug}>
                  <td className="px-4 py-2.5">{index + 1}</td>
                  <td className="px-4 py-2.5">
                    <Link to="/leaders/$slug" params={{ slug: match.leader.slug }} className="font-medium hover:underline">
                      {localizeLeader(match.leader, lang).name}
                    </Link>
                  </td>
                  <td className="px-4 py-2.5">{match.matched} / {match.answered}</td>
                  <td className="px-4 py-2.5 font-medium">{match.percent}%</td>
                  <td className="px-4 py-2.5">{typeKnown ? `${match.sharedLetters} / 4 (${match.leader.illustrativeType})` : t("n/a", "해당 없음")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-6xl px-5" aria-labelledby="share-heading">
        <h2 id="share-heading" className="text-2xl font-semibold">{t("Share your results", "결과 공유하기")}</h2>
        <div className="mt-6 grid items-start gap-8 md:grid-cols-[minmax(0,420px)_1fr]">
          <div ref={cardRef} className="rounded-xl bg-navy-deep p-7 app:max-md:p-5 text-primary-foreground">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-soft">{t("Across the Aisle", "Across the Aisle")}</p>
            <p className="mt-4 font-serif text-5xl font-semibold">{typeKnown ? type : "—"}</p>
            <p className="text-primary-foreground/75">{typeKnown ? typeName(type, lang) : t("Type not determined", "유형을 알 수 없음")}</p>
            <div className="mt-6 border-t border-primary-foreground/20 pt-5">
              <p className="text-xs uppercase tracking-wider text-primary-foreground/60">{t("Closest leadership match", "가장 가까운 리더십")}</p>
              <p className="mt-1 font-serif text-2xl font-semibold">{topLeader.name}</p>
              <p className="text-sm text-primary-foreground/75">
                {t(`${top.matched} of ${top.answered} leadership answers agree`, `리더십 답변 ${top.answered}개 중 ${top.matched}개 일치`)}
              </p>
            </div>
            <p className="mt-6 text-xs text-primary-foreground/60">
              {t("Illustrative, for learning and discussion. Not an endorsement.", "학습과 토론을 위한 예시입니다. 지지의 뜻이 아닙니다.")}
            </p>
          </div>
          <div className="space-y-3">
            {isNative ? (
              <>
                <Button size="lg" disabled={sharing} onClick={() => { void share(); }} className="w-full sm:w-auto"><Share2 /> {sharing ? t("Preparing…", "준비 중…") : t("Share my card", "카드 공유하기")}</Button>
                <p className="text-sm text-muted-foreground">{t("This result is also kept in More > Saved.", "이 결과는 더보기 > 저장한 항목에도 보관됩니다.")}</p>
              </>
            ) : (
              <>
                <Button disabled={sharing} onClick={() => { void share(); }} className="w-full sm:w-auto"><Download /> {t("Download card (PNG)", "카드 내려받기 (PNG)")}</Button>
                <div><Button variant="outline" onClick={() => { void copyLink(t); }} className="w-full sm:w-auto"><Link2 /> {t("Copy share link", "공유 링크 복사")}</Button></div>
              </>
            )}
            <div><Button asChild variant="ghost"><Link to="/quiz"><RotateCcw /> {t("Retake the assessment", "검사 다시 하기")}</Link></Button></div>
          </div>
        </div>
        <div className="mt-12"><NeutralityNote /></div>
      </section>
    </>
  );
}

interface MatchProps {
  readonly match: LeaderMatch;
  readonly questions: Questions;
}

function MatchFeature({ match, questions }: MatchProps): React.JSX.Element {
  const t = useT();
  const lang = useLang();
  const leader = localizeLeader(match.leader, lang);
  const agree = match.comparisons.filter((item) => item.agrees);
  const differ = match.comparisons.filter((item) => item.user !== "-" && !item.agrees);
  const sharedThemes = agree.map((item) => themeOf(questions, item.questionId).toLowerCase()).join(", ");
  return (
    <article className="mt-4 grid overflow-hidden rounded-lg border border-border bg-card shadow-card md:grid-cols-[300px_1fr]">
      <Portrait src={leader.portrait} name={leader.name} className="aspect-[4/5] md:aspect-auto md:h-full" />
      <div className="p-7 app:max-md:p-5">
        <p className="text-sm text-muted-foreground">{leader.country} · {leader.office} · {leader.yearsInOffice}</p>
        <h3 className="mt-1 text-4xl font-semibold">{leader.name}</h3>
        <p className="mt-2 text-lg">
          <span className="font-semibold text-accent">{t(`${match.percent}% agreement`, `${match.percent}% 일치`)}</span> ·{" "}
          {t(`${match.matched} of ${match.answered} leadership answers`, `리더십 답변 ${match.answered}개 중 ${match.matched}개`)}
        </p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          {agree.length === 0
            ? t(
                `Why this match: you share ${leader.name}'s interpreted approach on none of the themes you answered.`,
                `매칭 이유: 답한 주제 가운데 ${leader.name}의 해석된 방식과 일치하는 것이 없습니다.`,
              )
            : t(
                `Why this match: you share ${leader.name}'s interpreted approach on ${sharedThemes}.`,
                `매칭 이유: 다음 주제에서 ${leader.name}의 해석된 방식과 일치합니다: ${sharedThemes}.`,
              )}{" "}
          {leader.approach}
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h4 className="font-sans text-sm font-semibold uppercase tracking-wider">{t("Similarities", "비슷한 점")}</h4>
            <ul className="mt-2 space-y-1.5 text-sm">
              {agree.map((item) => (
                <li key={item.questionId}>✓ {themeOf(questions, item.questionId)}: {optionLabel(questions, item.questionId, item.leader)}</li>
              ))}
              {agree.length === 0 && <li className="text-muted-foreground">{t("None", "없음")}</li>}
            </ul>
          </div>
          <div>
            <h4 className="font-sans text-sm font-semibold uppercase tracking-wider">{t("Differences", "다른 점")}</h4>
            <ul className="mt-2 space-y-1.5 text-sm">
              {differ.map((item) => {
                const mine = item.user === "-" ? "" : optionLabel(questions, item.questionId, item.user);
                const theirs = optionLabel(questions, item.questionId, item.leader);
                return (
                  <li key={item.questionId}>
                    ✕ {themeOf(questions, item.questionId)}: {t(`you chose ${mine}, they leaned ${theirs}`, `나는 ${mine}, 지도자는 ${theirs}`)}
                  </li>
                );
              })}
              {differ.length === 0 && <li className="text-muted-foreground">{t("None among your answers", "답한 질문 중에는 없음")}</li>}
            </ul>
          </div>
        </div>
        <div className="mt-6">
          <h4 className="font-sans text-sm font-semibold uppercase tracking-wider">{t("Leadership characteristics", "리더십 특징")}</h4>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {leader.styles.map((style) => (
              <span key={style} className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium">{label(style, lang)}</span>
            ))}
          </div>
        </div>
        <Button asChild variant="outline" className="mt-6 h-auto min-h-9 whitespace-normal py-2">
          <Link to="/leaders/$slug" params={{ slug: leader.slug }}>{t("Read the full profile, including criticisms", "비판을 포함한 전체 소개 읽기")}</Link>
        </Button>
      </div>
    </article>
  );
}

function MatchSummary({ match, questions }: MatchProps): React.JSX.Element {
  const t = useT();
  const lang = useLang();
  const leader = localizeLeader(match.leader, lang);
  const agree = match.comparisons.filter((item) => item.agrees).map((item) => themeOf(questions, item.questionId).toLowerCase());
  return (
    <article className="grid grid-cols-[96px_minmax(0,1fr)] gap-5 rounded-lg border border-border bg-card p-7 app:max-md:p-5 shadow-card">
      <Portrait src={leader.portrait} name={leader.name} className="h-32 w-24 rounded-md" />
      <div className="min-w-0">
        <h4 className="text-xl font-semibold">{leader.name}</h4>
        <p className="text-sm text-muted-foreground">{leader.country} · {leader.yearsInOffice}</p>
        <p className="mt-2 text-sm">
          <span className="font-semibold text-accent">{match.percent}%</span> ·{" "}
          {t(`${match.matched} of ${match.answered} answers agree`, `답변 ${match.answered}개 중 ${match.matched}개 일치`)}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("Shared approach on:", "방식이 일치하는 주제:")} {agree.length === 0 ? t("none", "없음") : agree.join(", ")}.
        </p>
        <Link to="/leaders/$slug" params={{ slug: leader.slug }} className="mt-2 inline-block text-sm font-medium text-accent underline">{t("View profile", "소개 보기")}</Link>
      </div>
    </article>
  );
}
