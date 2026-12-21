import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import { FavoriteButton } from "@/components/site/FavoriteButton";
import { Portrait } from "@/components/site/Portrait";
import { Button } from "@/components/ui/button";
import { findLeader } from "@/data/leaders";
import { label, leadershipQuestions, localizeLeader } from "@/data/localize";
import { typeName } from "@/data/mbti";
import { useLang, useT } from "@/i18n/LangContext";
import { localMeta } from "@/lib/seo";
import { isNative } from "@/native/shell";

export const Route = createFileRoute("/leaders/$slug")({
  loader: ({ params }) => {
    const leader = findLeader(params.slug);
    if (leader === undefined) {
      throw notFound();
    }
    return { leader };
  },
  head: ({ loaderData, match }) => {
    if (loaderData === undefined) {
      return { meta: [{ title: "Leader not found · Across the Aisle" }, { name: "robots", content: "noindex" }] };
    }
    const { leader } = loaderData;
    const korean = localizeLeader(leader, "ko");
    const base = localMeta(
      match.context.lang,
      [leader.name, `${leader.summary} Biography, achievements, criticisms, timeline and references.`],
      [korean.name, `${korean.summary} 생애, 업적, 비판, 연표, 참고 자료.`],
    );
    return { meta: [...base.meta, { property: "og:image", content: leader.portrait }, { name: "twitter:image", content: leader.portrait }] };
  },
  notFoundComponent: LeaderNotFound,
  errorComponent: LeaderError,
  component: LeaderProfile,
});

function LeaderNotFound(): React.JSX.Element {
  const t = useT();
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-3xl font-semibold">{t("Leader not found", "지도자를 찾을 수 없습니다")}</h1>
      <Button asChild className="mt-6"><Link to="/leaders">{t("Back to the library", "자료실로 돌아가기")}</Link></Button>
    </div>
  );
}

function LeaderError(): React.JSX.Element {
  const t = useT();
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-3xl font-semibold">{t("This profile didn't load", "이 소개를 불러오지 못했습니다")}</h1>
      <Button asChild className="mt-6"><Link to="/leaders">{t("Back to the library", "자료실로 돌아가기")}</Link></Button>
    </div>
  );
}

function Section({ title, first = false, children }: { readonly title: string; readonly first?: boolean; readonly children: React.ReactNode }): React.JSX.Element {
  return (
    <section className={first ? "pb-8 pt-4" : "border-t border-border py-8"}>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div className="mt-4 leading-relaxed">{children}</div>
    </section>
  );
}

function LeaderProfile(): React.JSX.Element {
  const { leader: source } = Route.useLoaderData();
  const t = useT();
  const lang = useLang();
  const leader = localizeLeader(source, lang);
  const questions = leadershipQuestions(lang);
  return (
    <article>
      <header className="bg-navy-deep text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 app:max-md:gap-6 app:max-md:py-6 md:grid-cols-[280px_1fr] md:items-end">
          <figure className="relative">
            {isNative && <FavoriteButton slug={leader.slug} name={leader.name} className="absolute right-3 top-3 z-10" />}
            <Portrait src={leader.portrait} name={leader.name} className="aspect-[4/5] rounded-lg" priority />
            <figcaption className="mt-2 text-xs text-primary-foreground/60">{leader.portraitCredit}</figcaption>
          </figure>
          <div>
            {!isNative && <Link to="/leaders" className="text-sm text-accent-soft hover:underline">← {t("Leaders library", "지도자 자료실")}</Link>}
            <h1 className="mt-4 text-5xl app:max-md:mt-0 app:max-md:text-4xl font-semibold leading-tight">{leader.name}</h1>
            <p className="mt-3 text-lg text-primary-foreground/80">{leader.summary}</p>
            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
              <div><dt className="text-primary-foreground/60">{t("Office", "직책")}</dt><dd className="font-medium">{leader.office}</dd></div>
              <div><dt className="text-primary-foreground/60">{t("Years in office", "재임 기간")}</dt><dd className="font-medium">{leader.yearsInOffice}</dd></div>
              <div><dt className="text-primary-foreground/60">{t("Lived", "생몰")}</dt><dd className="font-medium">{leader.lived}</dd></div>
            </dl>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-10 app:max-md:gap-8 app:max-md:py-6 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="eyebrow pt-2">{t("Documented facts", "기록된 사실")}</p>
          <Section first title={t("Biography", "생애")}><p>{leader.biography}</p></Section>
          <Section title={t("Political background", "정치적 배경")}><p>{leader.background}</p></Section>
          <div className="grid gap-x-8 md:grid-cols-2">
            <Section title={t("Major achievements", "주요 업적")}>
              <ul className="list-disc space-y-2 pl-5">{leader.achievements.map((item) => <li key={item}>{item}</li>)}</ul>
            </Section>
            <Section title={t("Criticisms and controversies", "비판과 논란")}>
              <ul className="list-disc space-y-2 pl-5">{leader.criticisms.map((item) => <li key={item}>{item}</li>)}</ul>
            </Section>
          </div>
          <Section title={t("Historical timeline", "연표")}>
            <ol className="relative space-y-5 border-l-2 border-accent/40 pl-6">
              {leader.timeline.map((item) => (
                <li key={`${item.year}-${item.event}`}>
                  <span className="absolute -left-[7px] mt-1.5 size-3 rounded-full bg-accent" aria-hidden="true" />
                  <p className="font-serif text-lg font-semibold">{item.year}</p>
                  <p className="text-muted-foreground">{item.event}</p>
                </li>
              ))}
            </ol>
          </Section>

          <div className="mt-6 rounded-lg border-2 border-dashed border-accent/50 bg-accent-soft/30 p-6">
            <p className="eyebrow">{t("Interpretation: illustrative personality type and leadership style", "해석: 예시적 성격 유형과 리더십 유형")}</p>
            <h2 className="mt-2 text-2xl font-semibold">{t("Leadership approach", "리더십 방식")}</h2>
            <p className="mt-3 leading-relaxed">{leader.approach}</p>
            <p className="mt-4 text-sm"><strong>{t("Illustrative personality type:", "예시적 성격 유형:")}</strong> {leader.illustrativeType} ({typeName(leader.illustrativeType, lang)}). {leader.typeNote}</p>
            <h3 className="mt-5 font-sans text-sm font-semibold uppercase tracking-wider">{t("Interpreted stances used for matching", "매칭에 사용하는 해석된 입장")}</h3>
            <ul className="mt-2 grid gap-1.5 text-sm sm:grid-cols-2">
              {questions.map((question, index) => (
                <li key={question.id}>
                  <span className="text-muted-foreground">{question.theme}:</span>{" "}
                  <span className="font-medium">{leader.stances.charAt(index) === "B" ? question.bLabel : question.aLabel}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">
              {t(
                "These labels are the editors' interpretations of a complex historical record, not verified facts or psychological assessments.",
                "이 분류는 복잡한 역사 기록에 대한 편집자의 해석이며, 검증된 사실이나 심리 검사 결과가 아닙니다.",
              )}
            </p>
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-lg border border-border bg-card p-5">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-wider">{t("References", "참고 자료")}</h2>
            {lang === "ko" && <p className="mt-2 text-xs text-muted-foreground">참고 자료는 영어로 되어 있습니다.</p>}
            <ul className="mt-3 space-y-2.5 text-sm">
              {leader.references.map((ref) => (
                <li key={ref.url}>
                  <a href={ref.url} target="_blank" rel="noreferrer" className="inline-flex gap-1.5 text-accent underline">
                    {ref.title} <ExternalLink className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">{t("Last reviewed:", "최종 검토일:")} {leader.lastReviewed}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5">
            <p className="text-sm">{t("Leadership styles", "리더십 유형")}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {leader.styles.map((style) => (
                <Link key={style} to="/leaders" search={{ q: "", region: "", period: "", style }} className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium hover:underline">{label(style, lang)}</Link>
              ))}
            </div>
            <Button asChild variant="outline" className="mt-5 w-full">
              <Link to="/compare" search={{ a: leader.slug, b: "" }}>{t("Compare with another leader", "다른 지도자와 비교")}</Link>
            </Button>
          </div>
        </aside>
      </div>
    </article>
  );
}
