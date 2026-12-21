import { createFileRoute } from "@tanstack/react-router";
import { Printer } from "lucide-react";

import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/LangContext";
import { localMeta } from "@/lib/seo";
import { HERE } from "@/lib/site";
import { printPage } from "@/native/files";

export const Route = createFileRoute("/workshops")({
  head: ({ match }) =>
    localMeta(
      match.context.lang,
      ["Workshop materials", "Printable lesson outlines for teaching leadership and civic education with Across the Aisle."],
      ["워크숍 자료", "Across the Aisle로 리더십과 시민 교육을 가르칠 수 있는 인쇄용 수업 계획."],
    ),
  component: Workshops,
});

const LESSONS = [
  {
    title: ["Lesson 1 · Leadership styles (45 minutes)", "수업 1 · 리더십 유형 (45분)"],
    goal: ["Students describe different leadership approaches and recognise their own preferences.", "학생들이 다양한 리더십 방식을 설명하고 자신의 선호를 알아봅니다."],
    steps: [
      ["Warm-up (5 min): list qualities of a good leader on the board.", "도입 (5분): 좋은 지도자의 자질을 칠판에 적어 봅니다."],
      ["Assessment (15 min): students complete the Across the Aisle assessment individually.", "검사 (15분): 학생들이 각자 Across the Aisle 검사를 합니다."],
      ["Pairs (10 min): compare leadership profiles. Where did you disagree?", "짝 활동 (10분): 리더십 성향을 비교합니다. 어디에서 생각이 달랐나요?"],
      ["Class discussion (10 min): use the 'About your results' questions.", "전체 토론 (10분): '나의 결과에 대하여' 질문을 활용합니다."],
      ["Exit ticket (5 min): one sentence on why a style match is not policy agreement.", "마무리 (5분): 유형이 비슷한 것이 정책에 동의하는 것과 다른 이유를 한 문장으로 씁니다."],
    ],
  },
  {
    title: ["Lesson 2 · Weighing the record (50 minutes)", "수업 2 · 기록을 저울질하기 (50분)"],
    goal: ["Students evaluate a leader's achievements and criticisms using sources.", "학생들이 자료를 활용해 지도자의 업적과 비판을 평가합니다."],
    steps: [
      ["Groups each choose one leader profile.", "모둠마다 지도자 소개 하나를 고릅니다."],
      ["Read the biography, achievements and criticisms, and open at least one reference.", "생애, 업적, 비판을 읽고 참고 자료를 하나 이상 열어 봅니다."],
      ["Build a two-column 'evidence for / evidence against' chart.", "'긍정적 증거 / 부정적 증거' 두 칸짜리 표를 만듭니다."],
      ["Present a balanced 2-minute summary to the class.", "균형 잡힌 2분 요약을 학급 앞에서 발표합니다."],
      ["Reflect: which evidence changed your view?", "돌아보기: 어떤 증거가 생각을 바꾸었나요?"],
    ],
  },
  {
    title: ["Lesson 3 · Compare and debate (60 minutes)", "수업 3 · 비교와 토론 (60분)"],
    goal: ["Students compare two leaders and argue a position with evidence.", "학생들이 두 지도자를 비교하고 증거를 들어 자신의 입장을 주장합니다."],
    steps: [
      ["Use the Compare page to choose two leaders from different regions or eras.", "비교 페이지에서 지역이나 시대가 다른 두 지도자를 고릅니다."],
      ["Identify two similarities and two differences in their leadership stances.", "두 지도자의 리더십 입장에서 비슷한 점 두 가지와 다른 점 두 가지를 찾습니다."],
      ["Debate: 'Which approach would work better in a crisis today?'", "토론: '오늘날의 위기에는 어떤 방식이 더 효과적일까?'"],
      ["Debrief: separate documented facts from interpretation in the arguments made.", "정리: 나온 주장들에서 기록된 사실과 해석을 구분해 봅니다."],
    ],
  },
] as const;

function Workshops(): React.JSX.Element {
  const t = useT();
  return (
    <>
      <PageHeader eyebrow={t("Workshop materials", "워크숍 자료")} title={t("Ready-to-run lessons", "바로 쓸 수 있는 수업")}>
        {t(
          "Outlines for teachers, youth leaders and parents. Print this page or adapt the activities to your group.",
          "교사, 청소년 지도자, 부모를 위한 수업 계획입니다. 이 페이지를 인쇄하거나 모둠에 맞게 활동을 바꾸어 쓰세요.",
        )}
      </PageHeader>
      <div className="mx-auto max-w-4xl px-5 py-12">
        <Button variant="outline" className="no-print" onClick={() => { void printPage("Across the Aisle lessons"); }}><Printer /> {t("Print lesson outlines", "수업 계획 인쇄")}</Button>
        <div className="mt-8 space-y-8">
          {LESSONS.map((lesson) => (
            <section key={lesson.title[0]} className="rounded-lg border border-border bg-card p-7 shadow-card">
              <h2 className="text-2xl font-semibold">{t(lesson.title[0], lesson.title[1])}</h2>
              <p className="mt-2 text-muted-foreground"><strong className="text-foreground">{t("Goal:", "목표:")}</strong> {t(lesson.goal[0], lesson.goal[1])}</p>
              <ol className="mt-4 list-decimal space-y-2 pl-5">{lesson.steps.map((step) => <li key={step[0]}>{t(step[0], step[1])}</li>)}</ol>
            </section>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          {t(
            `Facilitator note: remind participants that personality type labels for historical figures are illustrative and that the ${HERE.en} takes no political side.`,
            `진행자 참고: 역사 속 인물의 성격 유형 분류는 예시일 뿐이며 이 ${HERE.ko} 어느 정치적 입장도 편들지 않는다는 점을 참가자들에게 알려 주세요.`,
          )}
        </p>
      </div>
    </>
  );
}
