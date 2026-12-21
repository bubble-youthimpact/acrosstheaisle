import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { PageHeader } from "@/components/site/PageHeader";
import { REGIONS } from "@/data/leaders";
import { label, localizedLeaders } from "@/data/localize";
import { useLang, useT } from "@/i18n/LangContext";
import { localMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/timelines")({
  head: ({ match }) =>
    localMeta(
      match.context.lang,
      ["Historical timelines", "Key events from the careers of historical leaders, arranged in one chronological timeline."],
      ["역사 연표", "역사 속 지도자들의 주요 사건을 하나의 연표로 시간순으로 정리했습니다."],
    ),
  component: Timelines,
});

function Timelines(): React.JSX.Element {
  const [region, setRegion] = useState("");
  const t = useT();
  const lang = useLang();
  const events = localizedLeaders(lang).filter((leader) => region === "" || leader.region === region)
    .flatMap((leader) => leader.timeline.map((item) => ({ ...item, leader })))
    .toSorted((a, b) => Math.trunc(Number(a.year)) - Math.trunc(Number(b.year)));
  return (
    <>
      <PageHeader eyebrow={t("Historical timelines", "역사 연표")} title={t("Leadership across the centuries", "여러 세기에 걸친 리더십")}>
        {t(
          "Every dated event from the profiles, in one timeline. Filter by region to follow one part of the world.",
          "인물 소개에 나오는 모든 사건을 하나의 연표에 담았습니다. 지역별로 걸러 한 지역의 흐름을 따라가 보세요.",
        )}
      </PageHeader>
      <div className="mx-auto max-w-4xl px-5 py-10">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t("Filter by region", "지역별 필터")}>
          {["", ...REGIONS].map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={region === item}
              onClick={() => { setRegion(item); }}
              className={cn("rounded-full border px-4 py-1.5 text-sm font-medium", region === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-accent")}
            >
              {item === "" ? t("All regions", "모든 지역") : label(item, lang)}
            </button>
          ))}
        </div>
        <ol className="relative mt-10 space-y-6 border-l-2 border-accent/40 pl-8">
          {events.map((item) => (
            <li key={`${item.leader.slug}-${item.year}-${item.event}`} className="relative">
              <span className="absolute -left-[41px] top-1.5 size-4 rounded-full border-4 border-background bg-accent" aria-hidden="true" />
              <p className="font-serif text-xl font-semibold">{item.year}</p>
              <p className="mt-0.5">{item.event}</p>
              <Link to="/leaders/$slug" params={{ slug: item.leader.slug }} className="text-sm font-medium text-accent hover:underline">
                {item.leader.name} · {item.leader.country}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
