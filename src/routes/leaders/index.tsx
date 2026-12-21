import { z } from "zod";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";

import { LeaderCard } from "@/components/site/LeaderCard";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LEADERS, PERIODS, REGIONS, STYLES } from "@/data/leaders";
import { label, localizeLeader } from "@/data/localize";
import { useLang, useT } from "@/i18n/LangContext";
import { localMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { isNative } from "@/native/shell";

const searchSchema = z.object({
  q: z.string().default(""),
  region: z.string().default(""),
  period: z.string().default(""),
  style: z.string().default(""),
});

export const Route = createFileRoute("/leaders/")({
  validateSearch: searchSchema,
  head: ({ match }) =>
    localMeta(
      match.context.lang,
      ["Historical leaders library", "Search and filter historical leaders by region, period and leadership style."],
      ["역사 속 지도자 자료실", "지역, 시대, 리더십 유형으로 역사 속 지도자를 검색하고 걸러 보세요."],
    ),
  component: LeadersLibrary,
});

interface FilterSelectProps {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly options: ReadonlyArray<string>;
  readonly onChange: (value: string) => void;
}

function FilterSelect({ id, label: title, value, options, onChange }: FilterSelectProps): React.JSX.Element {
  const t = useT();
  const lang = useLang();
  return (
    <div>
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</label>
      <select
        id={id}
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
        }}
        className="mt-1 h-10 w-full app:h-11 rounded-md border border-input bg-card px-3 text-sm"
      >
        <option value="">{t("All", "전체")}</option>
        {options.map((option) => (
          <option key={option} value={option}>{label(option, lang)}</option>
        ))}
      </select>
    </div>
  );
}

function LeadersLibrary(): React.JSX.Element {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const t = useT();
  const lang = useLang();
  const query = search.q.trim().toLowerCase();
  const results = LEADERS.filter((leader) => {
    const korean = localizeLeader(leader, "ko");
    // Names match in either language, so "Nyerere" and "니에레레" both work.
    const haystack = `${leader.name} ${leader.country} ${leader.office} ${korean.name} ${korean.country} ${korean.office}`.toLowerCase();
    return (
      (query === "" || haystack.includes(query)) &&
      (search.region === "" || leader.region === search.region) &&
      (search.period === "" || leader.period === search.period) &&
      (search.style === "" || leader.styles.some((style) => style === search.style))
    );
  });

  function update(key: "q" | "region" | "period" | "style", value: string): void {
    void navigate({ to: ".", search: (prev) => ({ ...prev, [key]: value }), replace: true });
  }

  const filtered = search.q !== "" || search.region !== "" || search.period !== "" || search.style !== "";

  const filters = (
    <>
      <FilterSelect id="region" label={t("Country / region", "나라 / 지역")} value={search.region} options={REGIONS} onChange={(value) => { update("region", value); }} />
      <FilterSelect id="period" label={t("Historical period", "시대")} value={search.period} options={PERIODS} onChange={(value) => { update("period", value); }} />
      <FilterSelect id="style" label={t("Leadership style", "리더십 유형")} value={search.style} options={STYLES} onChange={(value) => { update("style", value); }} />
    </>
  );

  return (
    <>
      <PageHeader eyebrow={t("Leadership library", "지도자 자료실")} title={t("Historical leaders", "역사 속 지도자")}>
        {t(
          "Leaders from different countries, eras and political traditions. Each profile presents achievements and criticisms side by side.",
          "여러 나라와 시대, 정치 전통의 지도자들을 모았습니다. 모든 소개는 업적과 비판을 나란히 보여 줍니다.",
        )}
      </PageHeader>
      <div className="mx-auto max-w-6xl px-5 py-10 app:max-md:py-6">
        <div className={cn("rounded-lg border border-border bg-card shadow-card", isNative ? "p-4" : "grid gap-4 p-5 md:grid-cols-[2fr_1fr_1fr_1fr]")}>
          <div>
            <label htmlFor="leader-search" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("Search", "검색")}</label>
            <div className="relative mt-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                id="leader-search"
                value={search.q}
                placeholder={t("Name, country or office", "이름, 나라 또는 직책")}
                className="h-10 bg-card pl-9 app:h-11"
                onChange={(event) => {
                  update("q", event.target.value);
                }}
              />
            </div>
          </div>
          {isNative ? (
            <details className="mt-3" open={search.region !== "" || search.period !== "" || search.style !== ""}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-accent"><SlidersHorizontal className="size-4" aria-hidden="true" />{t("Filter by region, period or style", "지역, 시대, 유형으로 거르기")}</summary>
              <div className="mt-1 grid gap-3 sm:grid-cols-3">{filters}</div>
            </details>
          ) : filters}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 app:max-md:mt-4">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {t(`Showing ${results.length} of ${LEADERS.length} leaders`, `지도자 ${LEADERS.length}명 중 ${results.length}명 표시`)}
          </p>
          <div className="flex gap-2">
            {filtered && (
              <Button variant="ghost" size="sm" onClick={() => { void navigate({ to: ".", search: { q: "", region: "", period: "", style: "" } }); }}>
                {t("Clear filters", "필터 지우기")}
              </Button>
            )}
            <Button asChild variant="outline" size="sm"><Link to="/compare">{t("Compare two leaders", "두 지도자 비교")}</Link></Button>
          </div>
        </div>
        {results.length === 0 ? (
          <p className="mt-16 text-center text-lg text-muted-foreground">{t("No leaders match these filters.", "조건에 맞는 지도자가 없습니다.")}</p>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 app:max-md:mt-4 app:max-md:grid-cols-2 app:max-md:gap-3">
            {results.map((leader) => (
              <LeaderCard key={leader.slug} leader={leader} compact />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
