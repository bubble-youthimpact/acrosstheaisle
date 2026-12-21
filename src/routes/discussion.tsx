import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/PageHeader";
import { useT } from "@/i18n/LangContext";
import { localMeta } from "@/lib/seo";

export const Route = createFileRoute("/discussion")({
  head: ({ match }) =>
    localMeta(
      match.context.lang,
      ["Discussion questions", "Open-ended discussion prompts about leadership, history and civic values for classrooms and families."],
      ["토론 질문", "교실과 가정에서 리더십, 역사, 시민적 가치에 대해 이야기할 수 있는 열린 질문."],
    ),
  component: Discussion,
});

const GROUPS = [
  {
    title: ["About your results", "나의 결과에 대하여"],
    questions: [
      ["Did your leadership match surprise you? Which of your answers do you think drove it?", "매칭된 지도자가 의외였나요? 어떤 답변이 그 결과를 만들었다고 생각하나요?"],
      ["Is it possible to admire a leader's style while disagreeing with their decisions? Give an example.", "지도자의 결정에는 동의하지 않으면서 그 방식을 높이 평가할 수 있을까요? 예를 들어 보세요."],
      ["Which leadership question was hardest to answer, and why?", "어떤 리더십 질문이 가장 답하기 어려웠고, 그 이유는 무엇인가요?"],
    ],
  },
  {
    title: ["Leadership and power", "리더십과 권력"],
    questions: [
      ["When, if ever, is it justified for a leader to concentrate power to get things done?", "일을 해내기 위해 지도자가 권력을 집중하는 것이 정당할 때가 있다면, 그것은 언제일까요?"],
      ["Several leaders here delivered economic growth while restricting freedoms. How should we weigh those outcomes?", "여기 실린 지도자 가운데 몇몇은 자유를 제한하면서 경제 성장을 이루었습니다. 이런 결과를 어떻게 저울질해야 할까요?"],
      ["Why might stepping down voluntarily matter as much as winning an election?", "스스로 물러나는 일이 선거에서 이기는 것만큼 중요할 수 있는 이유는 무엇일까요?"],
    ],
  },
  {
    title: ["Judging history", "역사를 평가하기"],
    questions: [
      ["Should historical leaders be judged by the values of their time, ours, or both?", "역사 속 지도자는 그 시대의 가치로 평가해야 할까요, 오늘날의 가치로 평가해야 할까요, 아니면 둘 다일까요?"],
      ["Pick one profile. Which criticism do you find most serious, and which achievement most important?", "인물 소개 하나를 고르세요. 어떤 비판이 가장 심각하고 어떤 업적이 가장 중요하다고 생각하나요?"],
      ["How does who writes a history change how a leader is remembered?", "누가 역사를 쓰느냐에 따라 지도자가 기억되는 모습은 어떻게 달라질까요?"],
    ],
  },
  {
    title: ["Today", "오늘날"],
    questions: [
      ["Which leadership qualities matter most in your school, club or community?", "여러분의 학교나 동아리, 지역 사회에서는 어떤 리더십 자질이 가장 중요한가요?"],
      ["How can citizens hold leaders accountable between elections?", "선거와 선거 사이에 시민은 어떻게 지도자에게 책임을 물을 수 있을까요?"],
    ],
  },
] as const;

function Discussion(): React.JSX.Element {
  const t = useT();
  return (
    <>
      <PageHeader eyebrow={t("Discussion questions", "토론 질문")} title={t("Questions worth arguing about", "함께 따져 볼 만한 질문들")}>
        {t(
          "Open-ended prompts for classrooms, clubs and dinner tables. There are no right answers; good answers use evidence.",
          "교실과 동아리, 저녁 식탁에서 나눌 수 있는 열린 질문입니다. 정답은 없으며, 좋은 답은 증거를 바탕으로 합니다.",
        )}
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 md:grid-cols-2">
        {GROUPS.map((group) => (
          <section key={group.title[0]} className="rounded-lg border border-border bg-card p-7 shadow-card">
            <h2 className="text-2xl font-semibold">{t(group.title[0], group.title[1])}</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed">
              {group.questions.map((question) => <li key={question[0]}>{t(question[0], question[1])}</li>)}
            </ol>
          </section>
        ))}
      </div>
    </>
  );
}
