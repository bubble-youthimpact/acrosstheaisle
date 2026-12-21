import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Compass, GitCompare, Library, MessagesSquare, Presentation } from "lucide-react";

import { LeaderCard } from "@/components/site/LeaderCard";
import { ResourceLinks } from "@/components/site/ResourceLinks";
import { NeutralityNote } from "@/components/site/Neutrality";
import { Portrait } from "@/components/site/Portrait";
import { Button } from "@/components/ui/button";
import { LEADERS } from "@/data/leaders";
import { localizeLeader } from "@/data/localize";
import { typeName } from "@/data/mbti";
import { LEADERSHIP_QUESTIONS, PERSONALITY_QUESTIONS } from "@/data/questions";
import { useLang, useT } from "@/i18n/LangContext";
import { localMeta } from "@/lib/seo";
import { leaderOfTheDay } from "@/lib/daily";
import { isNative } from "@/native/shell";
import { useAppState } from "@/native/store";

export const Route = createFileRoute("/")({
  head: ({ match }) =>
    localMeta(
      match.context.lang,
      ["What kind of political leader are you?", "Take a two-stage assessment, discover a historical leadership match and explore the evidence behind it."],
      ["나는 어떤 정치 지도자일까?", "두 단계 검사를 하고, 나와 비슷한 역사 속 리더십을 찾아 그 근거를 살펴보세요."],
    ),
  component: Index,
});

const FEATURED = new Set(["nelson-mandela", "julius-nyerere", "wangari-maathai", "kim-dae-jung"]);

const STEPS = [
  { n: "1", title: ["Discover", "발견"], text: ["Answer 12 personality questions and 10 leadership questions, each with two choices.", "성격 질문 12개와 리더십 질문 10개에 답합니다. 모든 질문은 두 가지 선택지로 되어 있습니다."] },
  { n: "2", title: ["Compare", "비교"], text: ["See your closest historical match, the reasons behind it and two alternatives.", "나와 가장 가까운 역사 속 지도자와 그 이유, 그리고 다른 두 후보를 확인합니다."] },
  { n: "3", title: ["Learn", "배움"], text: ["Explore profiles with achievements, criticisms, timelines and references.", "업적, 비판, 연표, 참고 자료가 담긴 인물 소개를 살펴봅니다."] },
] as const;

const RESOURCES = [
  { to: "/compare", icon: GitCompare, title: ["Leadership comparison", "리더십 비교"], text: ["Put two leaders side by side.", "두 지도자를 나란히 놓고 비교합니다."] },
  { to: "/timelines", icon: Library, title: ["Historical timelines", "역사 연표"], text: ["Key moments across eras and regions.", "시대와 지역을 넘나드는 주요 사건."] },
  { to: "/civic-education", icon: BookOpen, title: ["Learn Politics Basics", "정치 기초 배우기"], text: ["15 educational modules on government, democracy and the rule of law.", "정부, 민주주의와 법치주의에 관한 교육 모듈 15개입니다."] },
  { to: "/discussion", icon: MessagesSquare, title: ["Discussion questions", "토론 질문"], text: ["Prompts for classrooms and families.", "교실과 가정에서 쓸 수 있는 질문."] },
  { to: "/workshops", icon: Presentation, title: ["Workshop materials", "워크숍 자료"], text: ["Ready-to-run lesson outlines.", "바로 쓸 수 있는 수업 계획."] },
  { to: "/about", icon: Compass, title: ["Methodology", "방법론"], text: ["How scoring and matching work.", "점수와 매칭이 계산되는 방식."] },
] as const;

function Index(): React.JSX.Element {
  const t = useT();
  const lang = useLang();
  const source = LEADERS.find((leader) => leader.slug === "nelson-mandela");
  const mandela = source === undefined ? undefined : localizeLeader(source, lang);
  const { draft } = useAppState();
  const today = localizeLeader(leaderOfTheDay(), lang);
  const done = draft === null ? 0 : draft.stage === "personality" ? draft.pIndex : (draft.selfType === null ? PERSONALITY_QUESTIONS.length : 0) + draft.lIndex;
  const total = LEADERSHIP_QUESTIONS.length + (draft?.selfType == null ? PERSONALITY_QUESTIONS.length : 0);
  const featured = LEADERS.filter((leader) => FEATURED.has(leader.slug));
  return (
    <>
      <section className="relative overflow-hidden bg-navy-deep text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.25fr_1fr] md:py-28 app:max-md:gap-10 app:max-md:pb-10 app:max-md:pt-8">
          <div className="fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-soft">
              {t("A fun way to explore political history", "정치사를 재미있게 탐구하는 방법")}
            </p>
            <h1 className="mt-5 text-5xl font-semibold leading-[1.05] md:text-6xl app:max-md:mt-3 app:max-md:text-4xl app:max-md:leading-[1.1]">
              {t("What kind of political leader are you?", "나는 어떤 정치 지도자일까?")}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed app:max-md:mt-4 app:max-md:text-base text-primary-foreground/80">
              {t(
                "Across the Aisle pairs a short personality assessment with questions about how you would govern, then shows which historical leaders led in similar ways, with the evidence behind each match.",
                "Across the Aisle은 짧은 성격 검사와 '나라면 어떻게 통치할까'에 대한 질문을 결합해, 비슷한 방식으로 나라를 이끈 역사 속 지도자를 근거와 함께 보여 줍니다.",
              )}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4 app:max-md:mt-6">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link to="/quiz">
                  {draft === null ? t("Start Your Assessment", "검사 시작하기") : t("Continue your assessment", "검사 이어서 하기")} <ArrowRight />
                </Link>
              </Button>
              <span className="text-sm text-primary-foreground/70">{draft === null ? t("22 questions · 5–7 minutes", "질문 22개 · 5–7분") : t(`Question ${done + 1} of ${total}`, `질문 ${done + 1} / ${total}`)}</span>
            </div>
          </div>
          {mandela !== undefined && (
            <div className="fade-up rounded-xl bg-card p-5 text-card-foreground shadow-2xl [animation-delay:150ms]">
              <p className="eyebrow">{t("Sample result", "결과 예시")}</p>
              <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-5">
                <Portrait src={mandela.portrait} name={mandela.name} className="h-36 w-28 rounded-md" priority />
                <div className="min-w-0">
                  <p className="font-serif text-4xl font-semibold">INFJ</p>
                  <p className="text-sm text-muted-foreground">{typeName("INFJ", lang)}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-accent">{t("Illustrative match", "예시 매칭")}</p>
                  <p className="font-serif text-lg font-semibold">{mandela.name}</p>
                  <p className="text-sm text-muted-foreground">{mandela.country} · {t("President", "대통령")}</p>
                </div>
              </div>
              <div className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                <p className="flex justify-between gap-3"><span>{t("Leadership profile", "리더십 성향")}</span><span className="font-medium">{t("Consultative · Reconciler", "협의형 · 화해 추구형")}</span></p>
                <p className="flex justify-between gap-3"><span>{t("Leadership agreement", "리더십 일치도")}</span><span className="font-medium">{t("9 of 10", "10개 중 9개")}</span></p>
              </div>
            </div>
          )}
        </div>
      </section>

      {isNative && <section className="mx-auto max-w-6xl px-5 pt-8">
        <Link to="/leaders/$slug" params={{ slug: today.slug }} className="grid grid-cols-[7rem_minmax(0,1fr)] overflow-hidden rounded-lg border border-border bg-card shadow-card active:bg-muted">
          <Portrait src={today.portrait} name={today.name} className="h-full" priority />
          <div className="p-4">
            <p className="eyebrow">{t("Leader of the day", "오늘의 지도자")}</p>
            <h2 className="mt-1 text-2xl font-semibold">{today.name}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{today.summary}</p>
          </div>
        </Link>
      </section>}

      <section className="mx-auto max-w-6xl px-5 py-20 app:max-md:py-12">
        <div className="grid gap-10 md:grid-cols-2 app:max-md:gap-6">
          <div>
            <p className="eyebrow">{t("What is Across the Aisle?", "Across the Aisle이란?")}</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{t("Two lenses, kept separate", "서로 분리된 두 개의 렌즈")}</h2>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              <strong className="text-foreground">{t("Your personality type", "성격 유형:")}</strong>{" "}
              {t(
                "comes from 12 everyday questions based on the four personality preference pairs. You can also pick your type yourself if you already know it.",
                "네 가지 성격 선호 쌍을 바탕으로 한 일상적인 질문 12개로 알아봅니다. 이미 자신의 유형을 알고 있다면 직접 고를 수도 있습니다.",
              )}
            </p>
            <p>
              <strong className="text-foreground">{t("Your leadership profile", "리더십 성향:")}</strong>{" "}
              {t(
                "comes from 10 questions about how you would govern. Your historical match is based on these leadership answers, not on personality labels.",
                "나라를 어떻게 이끌지에 대한 질문 10개로 알아봅니다. 역사 속 지도자 매칭은 성격 유형이 아니라 이 리더십 답변을 기준으로 합니다.",
              )}
            </p>
          </div>
        </div>

        <ol className="mt-16 grid gap-6 md:grid-cols-3 app:max-md:mt-8 app:max-md:gap-4">
          {STEPS.map((step) => (
            <li key={step.n} className="rounded-lg border border-border bg-card p-7 shadow-card app:max-md:p-5">
              <span className="font-serif text-4xl font-semibold text-accent">{step.n}</span>
              <h3 className="mt-3 text-2xl font-semibold">{t(step.title[0], step.title[1])}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{t(step.text[0], step.text[1])}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-5 py-20 app:max-md:py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{t("Featured leaders", "주요 지도자")}</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{t("From the leadership library", "지도자 자료실에서")}</h2>
            </div>
            <Button asChild variant="outline">
              <Link to="/leaders">{t(`Browse all ${LEADERS.length} leaders`, `지도자 ${LEADERS.length}명 모두 보기`)} <ArrowRight /></Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 app:max-md:mt-6 app:max-md:grid-cols-2 app:max-md:gap-3">
            {featured.map((leader) => (
              <LeaderCard key={leader.slug} leader={leader} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 app:max-md:py-12">
        <p className="eyebrow">{t("Educational resources", "교육 자료")}</p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{t("For students, teachers and families", "학생, 교사, 가족을 위한 자료")}</h2>
        <ResourceLinks items={RESOURCES} />
        <div className={isNative ? "mt-8" : "mt-14"}>
          <NeutralityNote />
        </div>
      </section>
    </>
  );
}
