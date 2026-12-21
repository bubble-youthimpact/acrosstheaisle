import { ArrowLeft, ArrowRight, Check, SkipForward } from "lucide-react";

import type { Answer } from "@/lib/scoring";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useT } from "@/i18n/LangContext";
import { cn } from "@/lib/utils";
import { isNative, tap } from "@/native/shell";

export interface StepQuestion {
  readonly id: string;
  readonly prompt: string;
  readonly a: string;
  readonly b: string;
  readonly theme?: string;
}

interface QuestionStepperProps {
  readonly stageLabel: string;
  readonly instructions: string;
  readonly questions: ReadonlyArray<StepQuestion>;
  readonly answers: ReadonlyArray<Answer>;
  readonly index: number;
  readonly onAnswer: (answer: Answer) => void;
  readonly onIndex: (index: number) => void;
  readonly onBackOut: () => void;
  readonly onFinish: () => void;
  readonly finishLabel: string;
}

export function QuestionStepper(props: QuestionStepperProps): React.JSX.Element {
  const { questions, answers, index } = props;
  const t = useT();
  const question = questions[index];
  const current = answers[index] ?? "-";
  const answeredCount = answers.filter((answer) => answer !== "-").length;
  const isLast = index === questions.length - 1;
  const progress = Math.round(((index + 1) / questions.length) * 100);

  function next(): void {
    if (isLast) {
      props.onFinish();
    } else {
      props.onIndex(index + 1);
    }
  }

  if (question === undefined) {
    return <p>{t("Question not found.", "질문을 찾을 수 없습니다.")}</p>;
  }

  return (
    <div className="mx-auto max-w-2xl">
      <p className="eyebrow">{props.stageLabel}</p>
      <p className="mt-2 text-sm text-muted-foreground">{index === 0 || !isNative ? props.instructions : ""}</p>
      <div className="mt-6 flex items-center justify-between text-sm font-medium">
        <span>
          {t(`Question ${index + 1} of ${questions.length}`, `질문 ${index + 1} / ${questions.length}`)}
        </span>
        <span className="text-muted-foreground">{t(`${answeredCount} answered`, `${answeredCount}개 응답`)}</span>
      </div>
      <Progress value={progress} className="mt-2 h-2" aria-label={t(`Progress: question ${index + 1} of ${questions.length}`, `진행 상황: 질문 ${index + 1} / ${questions.length}`)} />

      <fieldset key={question.id} className="fade-up mt-8 app:max-md:mt-6">
        <legend className="font-serif text-2xl font-semibold leading-snug md:text-3xl">
          {question.theme !== undefined && <span className="mb-2 block font-sans text-sm font-semibold text-accent">{question.theme}</span>}
          {question.prompt}
        </legend>
        <div className="mt-6 grid gap-3">
          {(["A", "B"] as const).map((key) => {
            const label = key === "A" ? question.a : question.b;
            const selected = current === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  tap();
                  props.onAnswer(key);
                }}
                className={cn(
                  "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-lg border-2 bg-card p-5 text-left transition-colors",
                  selected ? "border-accent bg-accent-soft/50" : "border-border hover:border-accent/50",
                )}
              >
                <span className={cn("grid size-8 place-items-center rounded-full border text-sm font-semibold", selected ? "border-accent bg-accent text-accent-foreground" : "border-border")}>
                  {key}
                </span>
                <span className="text-base md:text-lg">{label}</span>
                {selected ? <Check className="size-5 text-accent" aria-hidden="true" /> : <span />}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 app:max-md:mt-6">
        <Button
          variant="outline"
          onClick={() => {
            if (index === 0) {
              props.onBackOut();
            } else {
              props.onIndex(index - 1);
            }
          }}
        >
          <ArrowLeft /> {t("Back", "이전")}
        </Button>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            onClick={() => {
              props.onAnswer("-");
              next();
            }}
          >
            {t("Skip", "건너뛰기")} <SkipForward />
          </Button>
          <Button onClick={next} disabled={current === "-"}>
            {isLast ? props.finishLabel : t("Next", "다음")} <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
