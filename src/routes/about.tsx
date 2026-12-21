import { createFileRoute, Link } from "@tanstack/react-router";

import { NeutralityNote } from "@/components/site/Neutrality";
import { PageHeader } from "@/components/site/PageHeader";
import { LEADERS } from "@/data/leaders";
import { leadershipQuestions } from "@/data/localize";
import { PERSONALITY_QUESTIONS } from "@/data/questions";
import { useLang, useT } from "@/i18n/LangContext";
import { localMeta } from "@/lib/seo";
import { HERE } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: ({ match }) =>
    localMeta(
      match.context.lang,
      ["About & methodology", "How the Across the Aisle assessment, scoring and leader matching work, and their limitations."],
      ["소개와 방법론", "Across the Aisle의 검사, 점수 계산, 지도자 매칭이 어떻게 이루어지는지와 그 한계를 설명합니다."],
    ),
  component: About,
});

function Block({ title, children }: { readonly title: string; readonly children: React.ReactNode }): React.JSX.Element {
  return (
    <section className="border-t border-border py-10 first:border-t-0">
      <h2 className="text-3xl font-semibold">{title}</h2>
      <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted-foreground [&_strong]:text-foreground">{children}</div>
    </section>
  );
}

function About(): React.JSX.Element {
  const t = useT();
  const lang = useLang();
  const questions = leadershipQuestions(lang);
  const themes = questions.map((q) => q.theme.toLowerCase()).join(", ");
  return (
    <>
      <PageHeader eyebrow={t("About & methodology", "소개와 방법론")} title={t("How Across the Aisle works", "Across the Aisle은 이렇게 작동합니다")}>
        {t(
          "A transparent explanation of the assessment, the scoring, how leaders were chosen and what the results can and cannot tell you.",
          "검사와 점수 계산, 지도자 선정 방식, 그리고 결과가 알려 줄 수 있는 것과 없는 것을 투명하게 설명합니다.",
        )}
      </PageHeader>
      <div className="mx-auto max-w-3xl px-5 py-6">
        <Block title={t("The assessment", "검사")}>
          <p>
            <strong>{t("Stage 1: personality.", "1단계: 성격.")}</strong>{" "}
            {t(
              `${PERSONALITY_QUESTIONS.length} two-choice questions, 3 for each personality preference pair (E/I, S/N, T/F, J/P). If you already know your type you can select it and skip this stage.`,
              `두 가지 선택지로 된 질문 ${PERSONALITY_QUESTIONS.length}개로, 성격 선호 쌍(E/I, S/N, T/F, J/P)마다 3개씩입니다. 이미 자신의 유형을 알고 있다면 직접 고르고 이 단계를 건너뛸 수 있습니다.`,
            )}
          </p>
          <p>
            <strong>{t("Stage 2: leadership preferences.", "2단계: 리더십 선호.")}</strong>{" "}
            {t(
              `${questions.length} two-choice questions about governing: ${themes}.`,
              `통치에 관한 두 가지 선택지 질문 ${questions.length}개입니다: ${themes}.`,
            )}
          </p>
        </Block>
        <Block title={t("How scores work", "점수 계산 방식")}>
          <p>
            <strong>{t("Personality type:", "성격 유형:")}</strong>{" "}
            {t(
              "for each pair, the letter you chose more often wins. Skipped questions are not counted. If a pair is tied or fully skipped, the first letter is shown and flagged as uncertain on your results.",
              "쌍마다 더 자주 고른 글자가 선택됩니다. 건너뛴 질문은 세지 않습니다. 한 쌍이 동점이거나 모두 건너뛴 경우 첫 번째 글자를 표시하고, 결과에서 불확실하다고 알려 줍니다.",
            )}
          </p>
          <p>
            <strong>{t("Leader match:", "지도자 매칭:")}</strong>{" "}
            {t(
              "each leader has an interpreted stance (A or B) on each leadership question. Your score with a leader is the number of your answers that agree with their stance, divided by the number of leadership questions you answered. Skipped questions count as unanswered and are left out of both numbers.",
              "모든 지도자에게는 리더십 질문마다 해석된 입장(A 또는 B)이 있습니다. 한 지도자와의 점수는 그 입장과 일치하는 내 답변 수를 내가 답한 리더십 질문 수로 나눈 값입니다. 건너뛴 질문은 답하지 않은 것으로 보고 두 숫자 모두에서 제외합니다.",
            )}
          </p>
          <p>
            <strong>{t("Tie-breaking:", "동점 처리:")}</strong>{" "}
            {t(
              "if two leaders have the same score, the one whose illustrative personality type shares more letters with yours ranks higher. Personality never outweighs leadership answers. That keeps personality classification separate from leadership matching.",
              "두 지도자의 점수가 같으면 예시적 성격 유형이 내 유형과 더 많은 글자를 공유하는 지도자가 앞에 옵니다. 성격이 리더십 답변보다 우선하는 일은 없습니다. 이렇게 해서 성격 분류와 리더십 매칭을 분리합니다.",
            )}
          </p>
          <p>
            <strong>{t("Worked example:", "계산 예시:")}</strong>{" "}
            {t(
              "you answer 8 of 10 leadership questions and skip 2. A leader whose stance matches 6 of your 8 answers scores 6/8 = 75%.",
              "리더십 질문 10개 중 8개에 답하고 2개를 건너뛰었다고 합시다. 8개의 답변 중 6개가 어떤 지도자의 입장과 일치하면 점수는 6/8 = 75%입니다.",
            )}
          </p>
        </Block>
        <Block title={t("How leaders were chosen", "지도자 선정 방식")}>
          <p>
            {t(
              `The library currently includes ${LEADERS.length} leaders from different countries, eras and political traditions. They were chosen because their leadership styles are well documented, and they include widely admired and heavily criticised figures, democratic and authoritarian leaders, and leaders from every inhabited continent.`,
              `자료실에는 현재 여러 나라와 시대, 정치 전통의 지도자 ${LEADERS.length}명이 있습니다. 리더십 방식이 잘 기록되어 있는 인물을 골랐으며, 널리 존경받는 인물과 크게 비판받는 인물, 민주적 지도자와 권위주의적 지도자, 사람이 사는 모든 대륙의 지도자가 포함되어 있습니다.`,
            )}
          </p>
          <p>
            {t(
              "Including a leader is not an endorsement. Every profile lists both achievements and criticisms.",
              "지도자를 포함했다고 해서 그를 지지한다는 뜻은 아닙니다. 모든 소개에는 업적과 비판이 함께 실려 있습니다.",
            )}
          </p>
        </Block>
        <Block title={t("Facts versus interpretation", "사실과 해석의 구분")}>
          <p>
            {t("Each profile is split into two clearly labelled parts.", "모든 소개는 분명하게 표시된 두 부분으로 나뉩니다.")}{" "}
            <strong>{t("Documented facts", "기록된 사실")}</strong>{" "}
            {t(
              "(dates, offices, events, achievements and widely reported criticisms) come from the references listed on each profile. The",
              "(날짜, 직책, 사건, 업적, 널리 보도된 비판)은 각 소개에 실린 참고 자료에서 가져왔습니다.",
            )}{" "}
            <strong>{t("interpretation", "해석")}</strong>{" "}
            {t(
              "part covers the leadership approach, stances on the 10 questions and illustrative personality type. It is the editors' reading of the historical record.",
              "부분은 리더십 방식, 10개 질문에 대한 입장, 예시적 성격 유형을 다룹니다. 이는 역사 기록에 대한 편집자의 해석입니다.",
            )}
          </p>
          <p>
            <strong>{t("No historical leader took this assessment.", "이 검사를 받은 역사 속 지도자는 없습니다.")}</strong>{" "}
            {t(
              "Illustrative personality type labels are speculation, are often disputed and are never presented as scientifically verified.",
              "예시적 성격 유형 분류는 추측이며 이견이 많고, 과학적으로 검증된 것처럼 제시하지 않습니다.",
            )}
          </p>
        </Block>
        <Block title={t("Sources", "출처")}>
          <p>
            {t(
              "Profiles cite encyclopedia overviews and, where available, primary or institutional sources such as the Nobel Prize, the US National Archives, presidential libraries and foundations. Portraits come from Wikimedia Commons. Each profile shows the date it was last reviewed. If you spot an error, please",
              "소개는 백과사전 개요와, 가능한 경우 노벨상, 미국 국립문서기록관리청, 대통령 도서관, 재단 같은 1차 자료나 기관 자료를 인용합니다. 초상 사진은 위키미디어 공용에서 가져왔습니다. 각 소개에는 마지막으로 검토한 날짜가 표시됩니다. 오류를 발견하시면",
            )}{" "}
            <Link to="/feedback" className="font-medium text-accent underline">{t("tell us", "알려 주세요")}</Link>.
          </p>
        </Block>
        <Block title={t("Limitations", "한계")}>
          <p>
            {t(
              "Four-letter personality typing is popular but debated among psychologists, especially its reliability and its use of either/or categories. Twelve questions give only a rough indication. Two-choice questions simplify real political trade-offs. Results are for learning and discussion, not diagnosis, career advice or political guidance.",
              "네 글자 성격 유형은 널리 알려진 틀이지만 심리학자들 사이에서는 특히 신뢰도와 양자택일식 분류를 두고 논쟁이 있습니다. 질문 12개로는 대략적인 경향만 알 수 있습니다. 두 가지 선택지 질문은 실제 정치의 복잡한 선택을 단순화합니다. 결과는 학습과 토론을 위한 것이며 진단이나 진로 조언, 정치적 안내가 아닙니다.",
            )}
          </p>
        </Block>
        <Block title={t("Nonpartisanship", "정치적 중립")}>
          <p>
            {t(
              `A leadership-style match is not agreement with a politician's policies. This ${HERE.en} doesn\'t tell you what to believe.`,
              `리더십 유형이 비슷하다는 것이 그 정치인의 정책에 동의한다는 뜻은 아닙니다. 이 ${HERE.ko} 무엇을 믿어야 하는지 말하지 않습니다.`,
            )}
          </p>
        </Block>
        <Block title={t("Independence", "독립성")}>
          <p>{t("Across the Aisle is an independent educational app. It is not affiliated with, endorsed by or a source of official information from any government, political party, leader or personality-test publisher.", "Across the Aisle은 독립적인 교육용 앱입니다. 어떤 정부, 정당, 지도자, 성격 검사 발행사와도 제휴하거나 승인을 받지 않았으며, 정부의 공식 정보를 제공하지 않습니다.")}</p>
        </Block>
        <NeutralityNote />
      </div>
    </>
  );
}
