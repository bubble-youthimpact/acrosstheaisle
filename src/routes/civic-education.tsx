import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Download, FileText, Share2 } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { CIVICS_MODULES } from "@/data/civics-modules";
import { useLang, useT } from "@/i18n/LangContext";
import { localMeta } from "@/lib/seo";
import { openLesson, shareLesson } from "@/native/files";
import { isNative } from "@/native/shell";

export const Route = createFileRoute("/civic-education")({
  head: ({ match }) =>
    localMeta(
      match.context.lang,
      ["Learn Politics Basics", "Explore 15 educational PDF modules on politics, government, democracy and the rule of law, with activities and quizzes."],
      ["정치 기초 배우기", "정치, 정부, 민주주의와 법치주의에 관한 PDF 교육 모듈 15개를 활동과 퀴즈와 함께 살펴보세요."],
    ),
  component: CivicEducation,
});

const TOPICS = [
  {
    title: ["Separation of powers", "권력 분립"],
    text: [
      "Many constitutions divide power between a legislature that makes laws, an executive that carries them out and courts that interpret them. The idea is that each branch can check the others.",
      "많은 헌법은 법을 만드는 입법부, 법을 집행하는 행정부, 법을 해석하는 법원으로 권력을 나눕니다. 각 부가 서로를 견제할 수 있게 하려는 것입니다.",
    ],
  },
  {
    title: ["Head of state and head of government", "국가원수와 정부 수반"],
    text: [
      "Some countries combine these roles in one president; others split them between a monarch or president and a prime minister. Comparing leaders means noticing which role they actually held.",
      "어떤 나라는 대통령 한 사람이 두 역할을 함께 맡고, 어떤 나라는 군주나 대통령과 총리가 나누어 맡습니다. 지도자를 비교할 때는 실제로 어떤 역할을 맡았는지 살펴보아야 합니다.",
    ],
  },
  {
    title: ["Democracy and authoritarianism", "민주주의와 권위주의"],
    text: [
      "Political systems differ in how leaders are chosen and removed, how free the press is and whether opposition parties can compete. Several leaders in this library governed in systems that limited these freedoms.",
      "정치 체제는 지도자를 뽑고 물러나게 하는 방식, 언론의 자유, 야당이 경쟁할 수 있는지에 따라 다릅니다. 이 자료실의 지도자 가운데 여럿은 이런 자유가 제한된 체제에서 통치했습니다.",
    ],
  },
  {
    title: ["Rule of law", "법치주의"],
    text: [
      "The principle that laws apply equally to everyone, including those in power, and that changes to the law follow agreed procedures.",
      "법은 권력자를 포함한 모든 사람에게 똑같이 적용되며, 법을 바꿀 때는 합의된 절차를 따라야 한다는 원칙입니다.",
    ],
  },
  {
    title: ["Civil liberties and human rights", "시민의 자유와 인권"],
    text: [
      "Rights such as freedom of speech, assembly and fair trial. Leaders often face real trade-offs between these rights and security, especially in wartime.",
      "표현의 자유, 집회의 자유, 공정한 재판을 받을 권리 같은 권리입니다. 지도자들은 특히 전쟁 때 이런 권리와 안보 사이에서 어려운 선택에 놓이곤 합니다.",
    ],
  },
  {
    title: ["Accountability", "책임성"],
    text: [
      "Elections, courts, a free press and term limits are tools that hold leaders responsible for their decisions. Peaceful transfers of power are a key sign of accountable government.",
      "선거, 법원, 자유로운 언론, 임기 제한은 지도자가 자신의 결정에 책임을 지게 하는 수단입니다. 평화로운 정권 교체는 책임 있는 정부의 중요한 표시입니다.",
    ],
  },
] as const;

const SKILLS = [
  ["Separate what a source says happened from how it judges what happened.", "자료가 '무슨 일이 있었다'고 말하는 부분과 그 일을 평가하는 부분을 구분하세요."],
  ["Check more than one source, and notice who wrote each one and when.", "둘 이상의 자료를 확인하고, 누가 언제 썼는지 살펴보세요."],
  ["Ask what a leader achieved, at what cost, and for whom.", "지도자가 무엇을 이루었는지, 어떤 대가를 치렀는지, 누구를 위한 것이었는지 물어보세요."],
  ["Judge historical figures by evidence, and be open about the values you use to judge them.", "역사 속 인물을 증거로 판단하고, 판단에 쓰는 자신의 가치관을 솔직하게 밝히세요."],
] as const;

function CivicEducation(): React.JSX.Element {
  const t = useT();
  const lang = useLang();
  async function open(action: (path: string, name: string) => Promise<void>, module: (typeof CIVICS_MODULES)[number]): Promise<void> {
    try {
      await action(module.url, `Module ${String(module.number).padStart(2, "0")}.pdf`);
    } catch {
      toast.error(t("This PDF couldn't be opened. You may need a PDF reader app.", "PDF를 열지 못했습니다. PDF 뷰어 앱이 필요할 수 있습니다."));
    }
  }
  return (
    <>
      <PageHeader eyebrow={t("Educational materials", "교육 자료")} title={t("Learn Politics Basics", "정치 기초 배우기")}>
        {!__HAS_LESSONS__ ? t("The key ideas behind politics and government, in plain language.", "정치와 정부의 핵심 개념을 쉬운 말로 정리했습니다.") : t(
          "Start with the basics. Explore 15 modules with key concepts, real-world examples, practical activities, discussion questions and quizzes with answer keys.",
          "기초부터 시작하세요. 핵심 개념, 실제 사례, 실습 활동, 토론 질문과 정답이 포함된 퀴즈를 교육 모듈 15개에서 살펴보세요.",
        )}
      </PageHeader>
      <div className="mx-auto max-w-6xl px-5 py-12 app:max-md:py-6">
        {__HAS_LESSONS__ && <section aria-labelledby="modules-heading">
          <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div>
              <h2 id="modules-heading" className="text-3xl font-semibold">{t("Your learning modules", "학습 모듈")}</h2>
              <p className="mt-2 text-muted-foreground">{t("Follow modules 01–15 in order, or choose a topic that interests you. Each PDF has 6 pages.", "01~15번 모듈을 순서대로 읽거나 관심 있는 주제를 선택하세요. 각 PDF는 6쪽입니다.")}</p>
            </div>
            {!isNative && (
              <Button asChild variant="outline" className="h-auto min-h-11 whitespace-normal">
                <a href="/lessons/Civics_15_New.zip" download="Civics_15_New.zip"><Download aria-hidden="true" />{t("Download all 15 modules (ZIP)", "모듈 15개 모두 다운로드 (ZIP)")}</a>
              </Button>
            )}
          </div>
          <p className="mt-5 rounded-lg border border-border bg-muted/50 p-4 text-sm leading-relaxed text-muted-foreground">
            {t("These are the original supplied English-language PDFs. Titles and summaries are available in Korean; the PDF contents remain in English. Everyday examples and workshop scenarios are illustrative, and government arrangements vary by country.", "이 자료는 제공받은 영어 원본 PDF입니다. 제목과 요약은 한국어로도 제공하지만 PDF 본문은 영어입니다. 일상 예시와 워크숍 시나리오는 설명을 위한 가상 사례이며, 정부 제도는 나라마다 다릅니다.")}
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CIVICS_MODULES.map((module) => (
              <article key={module.number} className="flex min-w-0 flex-col rounded-lg border border-border bg-card p-6 shadow-card">
                <div className="flex items-center justify-between gap-3 text-accent">
                  <span className="text-xs font-semibold uppercase tracking-widest">{t("Module", "모듈")} {String(module.number).padStart(2, "0")}</span>
                  <FileText className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-semibold leading-snug">{t(module.title, module.titleKo)}</h3>
                <p className="mt-3 grow text-sm leading-relaxed text-muted-foreground">{t(module.description, module.descriptionKo)}</p>
                <p className="mt-5 text-xs text-muted-foreground">{t("PDF · 6 pages · English", "PDF · 6쪽 · 영어")}</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Button size="sm" aria-label={t(`Read module ${module.number}`, `${module.number}번 모듈 읽기`)} onClick={() => { void open(openLesson, module); }}><BookOpen aria-hidden="true" />{t("Read PDF", "PDF 읽기")}</Button>
                  <Button size="sm" variant="outline" aria-label={isNative ? t(`Save or share module ${module.number}`, `${module.number}번 모듈 저장 또는 공유`) : t(`Download module ${module.number}`, `${module.number}번 모듈 다운로드`)} onClick={() => { void open(shareLesson, module); }}>{isNative ? <><Share2 aria-hidden="true" />{t("Save or share", "저장·공유")}</> : <><Download aria-hidden="true" />{t("Download", "다운로드")}</>}</Button>
                </div>
              </article>
            ))}
          </div>
        </section>}
        <h2 className="mb-6 mt-14 text-3xl app:max-md:mt-10 font-semibold">{t("Politics basics at a glance", "정치 기초 한눈에 보기")}</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => (
            <article key={topic.title[0]} className="rounded-lg border border-border bg-card p-6 shadow-card">
              <h2 className="text-xl font-semibold">{t(topic.title[0], topic.title[1])}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{t(topic.text[0], topic.text[1])}</p>
            </article>
          ))}
        </div>
        <section className="mt-14 rounded-lg bg-navy-deep p-8 text-primary-foreground md:p-10">
          <h2 className="text-3xl font-semibold">{t("Thinking like a historian", "역사가처럼 생각하기")}</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {SKILLS.map((skill) => <li key={skill[0]} className="rounded-md bg-primary-foreground/10 p-4">{t(skill[0], skill[1])}</li>)}
          </ul>
        </section>
        {lang === "ko" ? (
          <p className="mt-10 text-muted-foreground">
            다음으로 <Link to="/discussion" className="font-medium text-accent underline">토론 질문</Link>이나{" "}
            <Link to="/workshops" className="font-medium text-accent underline">워크숍 자료</Link>를 살펴보세요.
          </p>
        ) : (
          <p className="mt-10 text-muted-foreground">
            Next: try the <Link to="/discussion" className="font-medium text-accent underline">discussion questions</Link> or the{" "}
            <Link to="/workshops" className="font-medium text-accent underline">workshop materials</Link>.
          </p>
        )}
      </div>
    </>
  );
}
