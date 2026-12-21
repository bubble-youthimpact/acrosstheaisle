import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { LEADERS } from "@/data/leaders";
import { localizeLeader } from "@/data/localize";
import portraits from "@/data/portrait-credits.json";
import { useLang, useT } from "@/i18n/LangContext";

export const Route = createFileRoute("/credits")({ component: Credits });

interface Credit {
  readonly author: string;
  readonly license: string;
  readonly licenseUrl: string;
  readonly source: string;
}
const CREDITS = new Map<string, Credit>(Object.entries(portraits));

function Credits(): React.JSX.Element {
  const t = useT();
  const lang = useLang();
  const [notices, setNotices] = useState("");
  useEffect(() => {
    void fetch("/licenses.txt").then(async (response) => { setNotices(await response.text()); }).catch(() => {});
  }, []);
  return (
    <div className="mx-auto max-w-3xl space-y-10 px-5 py-8">
      <section>
        <h1 className="text-3xl font-semibold">{t("Portraits", "초상 사진")}</h1>
        <p className="mt-2 text-muted-foreground">{t("From Wikimedia Commons, resized for this app.", "위키미디어 공용의 사진을 앱에 맞게 크기를 조정했습니다.")}</p>
        <ul className="mt-4 divide-y divide-border text-sm">
          {LEADERS.map((leader) => {
            const credit = CREDITS.get(leader.slug);
            return credit === undefined ? null : (
              <li key={leader.slug} className="py-3 [overflow-wrap:anywhere]">
                <a href={credit.source} className="font-semibold text-accent underline">{localizeLeader(leader, lang).name}</a>
                <p className="mt-0.5 text-muted-foreground">
                  {credit.author} · {credit.licenseUrl === "" ? credit.license : <a href={credit.licenseUrl} className="underline">{credit.license}</a>}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
      <section>
        <h2 className="text-3xl font-semibold">{t("Open source software and fonts", "오픈 소스 소프트웨어와 글꼴")}</h2>
        <pre className="mt-4 whitespace-pre-wrap break-words font-sans text-xs text-muted-foreground">{notices}</pre>
      </section>
    </div>
  );
}
