import { z } from "zod";
import { createFileRoute, Link } from "@tanstack/react-router";

import type { Leader } from "@/data/leaders";

import { PageHeader } from "@/components/site/PageHeader";
import { Portrait } from "@/components/site/Portrait";
import { findLeader, LEADERS } from "@/data/leaders";
import { leadershipQuestions, localizeLeader } from "@/data/localize";
import { useLang, useT } from "@/i18n/LangContext";
import { localMeta } from "@/lib/seo";

const searchSchema = z.object({
  a: z.string().default(""),
  b: z.string().default(""),
});

export const Route = createFileRoute("/compare")({
  validateSearch: searchSchema,
  head: ({ match }) =>
    localMeta(
      match.context.lang,
      ["Compare two leaders", "Put two historical leaders side by side: offices, achievements, criticisms and leadership approach."],
      ["두 지도자 비교", "두 역사 속 지도자의 직책, 업적, 비판, 리더십 방식을 나란히 비교해 보세요."],
    ),
  component: Compare,
});

function Picker({ id, label, value, onChange }: { readonly id: string; readonly label: string; readonly value: string; readonly onChange: (v: string) => void }): React.JSX.Element {
  const t = useT();
  const lang = useLang();
  return (
    <div>
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <select id={id} value={value} onChange={(event) => { onChange(event.target.value); }} className="mt-1 h-11 w-full rounded-md border border-input bg-card px-3">
        <option value="">{t("Choose a leader…", "지도자를 선택하세요…")}</option>
        {LEADERS.map((leader) => <option key={leader.slug} value={leader.slug}>{localizeLeader(leader, lang).name}</option>)}
      </select>
    </div>
  );
}

function Column({ leader: source }: { readonly leader: Leader | undefined }): React.JSX.Element {
  const t = useT();
  const lang = useLang();
  if (source === undefined) {
    return <div className="grid min-h-48 place-items-center rounded-lg border-2 border-dashed border-border text-muted-foreground">{t("No leader selected", "선택된 지도자가 없습니다")}</div>;
  }
  const leader = localizeLeader(source, lang);
  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-card">
      <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4">
        <Portrait src={leader.portrait} name={leader.name} className="h-28 w-22 rounded-md" />
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold">{leader.name}</h2>
          <p className="text-sm text-muted-foreground">{leader.country}</p>
          <p className="text-sm text-muted-foreground">{leader.office}, {leader.yearsInOffice}</p>
        </div>
      </div>
      <h3 className="mt-5 font-sans text-sm font-semibold uppercase tracking-wider">{t("Achievements", "업적")}</h3>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm">{leader.achievements.map((item) => <li key={item}>{item}</li>)}</ul>
      <h3 className="mt-5 font-sans text-sm font-semibold uppercase tracking-wider">{t("Criticisms", "비판")}</h3>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm">{leader.criticisms.map((item) => <li key={item}>{item}</li>)}</ul>
      <h3 className="mt-5 font-sans text-sm font-semibold uppercase tracking-wider">{t("Approach (interpretation)", "방식 (해석)")}</h3>
      <p className="mt-2 text-sm">{leader.approach}</p>
      <Link to="/leaders/$slug" params={{ slug: leader.slug }} className="mt-4 inline-block text-sm font-medium text-accent underline">{t("Full profile", "전체 소개")}</Link>
    </div>
  );
}

function Compare(): React.JSX.Element {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const t = useT();
  const lang = useLang();
  const left = findLeader(search.a);
  const right = findLeader(search.b);
  const questions = leadershipQuestions(lang);
  return (
    <>
      <PageHeader eyebrow={t("Leadership comparison", "리더십 비교")} title={t("Compare two leaders", "두 지도자 비교")}>
        {t(
          "Choose two leaders to see their records and interpreted leadership stances side by side.",
          "두 지도자를 골라 기록과 해석된 리더십 입장을 나란히 살펴보세요.",
        )}
      </PageHeader>
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid gap-4 md:grid-cols-2">
          <Picker id="leader-a" label={t("First leader", "첫 번째 지도자")} value={search.a} onChange={(value) => { void navigate({ to: ".", search: (prev) => ({ ...prev, a: value }), replace: true }); }} />
          <Picker id="leader-b" label={t("Second leader", "두 번째 지도자")} value={search.b} onChange={(value) => { void navigate({ to: ".", search: (prev) => ({ ...prev, b: value }), replace: true }); }} />
        </div>
        {left !== undefined && right !== undefined && (
          <div className="mt-8 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[520px] text-sm">
              <caption className="bg-secondary px-4 py-3 text-left font-semibold">{t("Interpreted leadership stances", "해석된 리더십 입장")}</caption>
              <thead><tr className="text-left"><th className="px-4 py-2">{t("Theme", "주제")}</th><th className="px-4 py-2">{localizeLeader(left, lang).name}</th><th className="px-4 py-2">{localizeLeader(right, lang).name}</th></tr></thead>
              <tbody className="divide-y divide-border bg-card">
                {questions.map((question, index) => {
                  const a = left.stances.charAt(index) === "B" ? question.bLabel : question.aLabel;
                  const b = right.stances.charAt(index) === "B" ? question.bLabel : question.aLabel;
                  return (
                    <tr key={question.id} className={a === b ? "bg-accent-soft/40" : ""}>
                      <td className="px-4 py-2 text-muted-foreground">{question.theme}</td>
                      <td className="px-4 py-2 font-medium">{a}</td>
                      <td className="px-4 py-2 font-medium">{b}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Column leader={left} />
          <Column leader={right} />
        </div>
      </div>
    </>
  );
}
