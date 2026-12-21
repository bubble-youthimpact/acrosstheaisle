import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import type { Answer } from "@/lib/scoring";

import { QuestionStepper } from "@/components/site/QuestionStepper";
import { Button } from "@/components/ui/button";
import { MBTI_CODES, typeName } from "@/data/mbti";
import { leadershipQuestions, personalityQuestions } from "@/data/localize";
import { LEADERSHIP_QUESTIONS, PERSONALITY_QUESTIONS } from "@/data/questions";
import { useLang, useT } from "@/i18n/LangContext";
import { encodeAnswers } from "@/lib/scoring";
import { localMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { celebrate, claimBack } from "@/native/shell";
import { getState, setState } from "@/native/store";

export const Route = createFileRoute("/quiz")({
  head: ({ match }) =>
    localMeta(
      match.context.lang,
      ["Assessment", "A two-stage assessment: 12 personality questions and 10 leadership preference questions."],
      ["검사", "두 단계 검사: 성격 질문 12개와 리더십 선호 질문 10개."],
    ),
  component: Quiz,
});

type Stage = "choose" | "personality" | "leadership";

function blank(length: number): Array<Answer> {
  return Array.from({ length }, (): Answer => "-");
}

function Quiz(): React.JSX.Element {
  const navigate = useNavigate();
  const t = useT();
  const lang = useLang();
  // An unfinished quiz picks up at the same question, even after the app is closed.
  const [draft] = useState(() => getState().draft);
  const [stage, setStage] = useState<Stage>(draft?.stage ?? "choose");
  const [selfType, setSelfType] = useState<string | null>(draft?.selfType ?? null);
  const [personality, setPersonality] = useState<Array<Answer>>(() => [...(draft?.personality ?? blank(PERSONALITY_QUESTIONS.length))]);
  const [leadership, setLeadership] = useState<Array<Answer>>(() => [...(draft?.leadership ?? blank(LEADERSHIP_QUESTIONS.length))]);
  const [pIndex, setPIndex] = useState(draft?.pIndex ?? 0);
  const [lIndex, setLIndex] = useState(draft?.lIndex ?? 0);
  const finished = useRef(false);

  useEffect(() => {
    if (!finished.current) {
      setState({ draft: stage === "choose" ? null : { stage, selfType, personality, leadership, pIndex, lIndex } });
    }
  }, [stage, selfType, personality, leadership, pIndex, lIndex]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage, pIndex, lIndex]);

  function leaveLeadership(): void {
    if (selfType === null) {
      setStage("personality");
      setPIndex(PERSONALITY_QUESTIONS.length - 1);
    } else {
      setStage("choose");
    }
  }

  // Android's back button steps back one question instead of leaving the quiz.
  useEffect(() => {
    if (stage === "choose") {
      return;
    }
    return claimBack(() => {
      if (stage === "personality") {
        if (pIndex === 0) {
          setStage("choose");
        } else {
          setPIndex(pIndex - 1);
        }
      } else if (lIndex === 0) {
        leaveLeadership();
      } else {
        setLIndex(lIndex - 1);
      }
    });
  });

  function finish(): void {
    finished.current = true;
    setState({ draft: null });
    celebrate();
    void navigate({
      to: "/results",
      search: {
        t: selfType ?? "",
        p: selfType === null ? encodeAnswers(personality) : "",
        l: encodeAnswers(leadership),
      },
    });
  }

  if (stage === "personality") {
    return (
      <section className="px-5 py-14 app:max-md:py-6">
        <QuestionStepper
          stageLabel={t("Stage 1 of 2 · Personality", "2단계 중 1단계 · 성격")}
          instructions={t(
            "Choose the option that feels most natural to you, not the one you think is best. Skip any question you're unsure about; skipped questions aren't counted.",
            "가장 좋아 보이는 답이 아니라 자신에게 가장 자연스러운 답을 고르세요. 잘 모르겠는 질문은 건너뛰어도 됩니다. 건너뛴 질문은 점수에 포함되지 않습니다.",
          )}
          questions={personalityQuestions(lang)}
          answers={personality}
          index={pIndex}
          onIndex={setPIndex}
          onAnswer={(answer) => {
            setPersonality((prev) => prev.map((value, i) => (i === pIndex ? answer : value)));
          }}
          onBackOut={() => {
            setStage("choose");
          }}
          onFinish={() => {
            setLIndex(0);
            setStage("leadership");
          }}
          finishLabel={t("Continue to stage 2", "2단계로 계속")}
        />
      </section>
    );
  }

  if (stage === "leadership") {
    return (
      <section className="px-5 py-14 app:max-md:py-6">
        <QuestionStepper
          stageLabel={t("Stage 2 of 2 · Leadership preferences", "2단계 중 2단계 · 리더십 선호")}
          instructions={t(
            "These questions are about how you think a country should be governed. There are no right answers; each option describes a real approach leaders have taken.",
            "나라를 어떻게 다스려야 한다고 생각하는지 묻는 질문입니다. 정답은 없습니다. 각 선택지는 실제 지도자들이 택했던 방식을 나타냅니다.",
          )}
          questions={leadershipQuestions(lang)}
          answers={leadership}
          index={lIndex}
          onIndex={setLIndex}
          onAnswer={(answer) => {
            setLeadership((prev) => prev.map((value, i) => (i === lIndex ? answer : value)));
          }}
          onBackOut={leaveLeadership}
          onFinish={finish}
          finishLabel={t("See my results", "결과 보기")}
        />
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-5 py-16 app:max-md:py-8">
      <p className="eyebrow">{t("Assessment", "검사")}</p>
      <h1 className="mt-3 text-4xl font-semibold md:text-5xl">{t("How would you like to begin?", "어떻게 시작할까요?")}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        {t(
          "Every question has two choices. You can go back, change an answer or skip at any time. Results are illustrative, not diagnostic.",
          "모든 질문에는 두 가지 선택지가 있습니다. 언제든지 이전으로 돌아가거나 답을 바꾸거나 건너뛸 수 있습니다. 결과는 예시일 뿐 진단이 아닙니다.",
        )}
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2 app:max-md:mt-6 app:max-md:gap-5">
        <div className="rounded-lg border border-border bg-card p-7 shadow-card app:max-md:p-5">
          <span className="font-serif text-3xl font-semibold text-accent">A</span>
          <h2 className="mt-2 text-2xl font-semibold">{t("I know my type", "내 성격 유형을 알고 있어요")}</h2>
          <p className="mt-2 text-muted-foreground">{t("Select one of 16 types, then answer the 10 leadership questions.", "16가지 유형 중 하나를 고른 뒤 리더십 질문 10개에 답합니다.")}</p>
          <div className="mt-5 grid grid-cols-4 gap-2" role="radiogroup" aria-label={t("Your personality type", "나의 성격 유형")}>
            {MBTI_CODES.map((code) => (
              <button
                key={code}
                type="button"
                role="radio"
                aria-checked={selfType === code}
                title={typeName(code, lang)}
                onClick={() => {
                  setSelfType(code);
                }}
                className={cn(
                  "rounded-md border py-2.5 app:min-h-11 text-sm font-semibold tracking-wide transition-colors",
                  selfType === code ? "border-accent bg-accent text-accent-foreground" : "border-border hover:border-accent/60",
                )}
              >
                {code}
              </button>
            ))}
          </div>
          <Button
            className="mt-6 w-full"
            disabled={selfType === null}
            onClick={() => {
              setLIndex(0);
              setStage("leadership");
            }}
          >
            {selfType === null ? t("Pick a type", "유형을 고르세요") : t(`Continue as ${selfType}`, `${selfType}(으)로 계속`)} <ArrowRight />
          </Button>
        </div>
        <div className="rounded-lg border border-border bg-card p-7 shadow-card app:max-md:p-5">
          <span className="font-serif text-3xl font-semibold text-accent">B</span>
          <h2 className="mt-2 text-2xl font-semibold">{t("Help me find my type", "내 유형을 찾아 주세요")}</h2>
          <p className="mt-2 text-muted-foreground">
            {t(
              "Answer 12 quick personality questions (stage 1), then 10 leadership questions (stage 2).",
              "간단한 성격 질문 12개(1단계)에 답한 뒤 리더십 질문 10개(2단계)에 답합니다.",
            )}
          </p>
          <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
            <li>· {t("3 questions for each personality preference pair", "성격 선호 쌍마다 질문 3개")}</li>
            <li>· {t("Skipped questions are left out of the score", "건너뛴 질문은 점수에서 제외")}</li>
            <li>· {t("About 5–7 minutes in total", "모두 합쳐 약 5–7분")}</li>
          </ul>
          <Button
            className="mt-6 w-full"
            onClick={() => {
              setSelfType(null);
              setPIndex(0);
              setStage("personality");
            }}
          >
            {t("Start personality questions", "성격 질문 시작")} <ArrowRight />
          </Button>
        </div>
      </div>
      <p className="mt-6 text-sm text-muted-foreground">{t("You can change your route later.", "나중에 다른 경로를 선택할 수 있습니다.")}</p>
    </section>
  );
}
