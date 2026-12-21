import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";

import { LeaderCard } from "@/components/site/LeaderCard";
import { Button } from "@/components/ui/button";
import { findLeader } from "@/data/leaders";
import { localizeLeader } from "@/data/localize";
import { useLang, useT } from "@/i18n/LangContext";
import { removeResult, useAppState } from "@/native/store";

export const Route = createFileRoute("/saved")({ component: Saved });

function Saved(): React.JSX.Element {
  const t = useT();
  const lang = useLang();
  const { results, favorites } = useAppState();
  const leaders = favorites.flatMap((slug) => findLeader(slug) ?? []);
  const date = new Intl.DateTimeFormat(lang, { dateStyle: "medium" });
  return (
    <div className="mx-auto max-w-4xl space-y-12 px-5 py-8">
      <section>
        <h1 className="text-3xl font-semibold">{t("Your results", "나의 결과")}</h1>
        {results.length === 0 ? (
          <div className="mt-4 rounded-lg border-2 border-dashed border-border p-6 text-center text-muted-foreground">
            <p>{t("Finish the assessment and your result is kept here.", "검사를 마치면 결과가 여기에 저장됩니다.")}</p>
            <Button asChild className="mt-4"><Link to="/quiz">{t("Start assessment", "검사 시작")}</Link></Button>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
            {results.map((result) => {
              const leader = findLeader(result.leader);
              const name = leader === undefined ? "" : localizeLeader(leader, lang).name;
              return (
                <li key={result.id} className="flex items-center">
                  <Link to="/results" search={{ ...result.search }} className="flex min-w-0 flex-1 items-center gap-4 p-4 active:bg-muted">
                    <span className="w-16 shrink-0 font-serif text-2xl font-semibold">{result.type}</span>
                    <span className="min-w-0">
                      <span className="block font-semibold">{name}</span>
                      <span className="block text-sm text-muted-foreground">{t(`${result.percent}% agreement`, `${result.percent}% 일치`)} · {date.format(result.savedAt)}</span>
                    </span>
                  </Link>
                  <button type="button" onClick={() => { removeResult(result.id); }} aria-label={t(`Delete result: ${name}`, `결과 삭제: ${name}`)} className="mr-2 grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground active:bg-muted">
                    <Trash2 className="size-5" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
      <section>
        <h2 className="text-3xl font-semibold">{t("Favorite leaders", "즐겨찾는 지도자")}</h2>
        {leaders.length === 0 ? (
          <div className="mt-4 rounded-lg border-2 border-dashed border-border p-6 text-center text-muted-foreground">
            <p>{t("Tap the heart on any leader to keep them here.", "지도자의 하트를 누르면 여기에 저장됩니다.")}</p>
            <Button asChild variant="outline" className="mt-4"><Link to="/leaders">{t("Browse leaders", "지도자 둘러보기")}</Link></Button>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">{leaders.map((leader) => <LeaderCard key={leader.slug} leader={leader} />)}</div>
        )}
      </section>
    </div>
  );
}
