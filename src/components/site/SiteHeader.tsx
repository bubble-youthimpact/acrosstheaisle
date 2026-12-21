import { Link, useLocation, useRouter } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { useT } from "@/i18n/LangContext";
import { cn } from "@/lib/utils";
import { goBack, isNative } from "@/native/shell";

import { LanguageSwitch } from "./LanguageSwitch";
import { Mark } from "./Mark";
import { TABS, WIDE_NAV } from "./nav-links";

const TITLES: ReadonlyArray<readonly [string, string, string]> = [
  ["/results", "Your results", "나의 결과"],
  ["/leaders/", "Leader profile", "지도자 소개"],
  ["/compare", "Compare", "비교"],
  ["/civic-education", "Politics basics", "정치 기초"],
  ["/timelines", "Timelines", "연표"],
  ["/discussion", "Discussion", "토론 질문"],
  ["/workshops", "Workshops", "워크숍 자료"],
  ["/saved", "Saved", "저장한 항목"],
  ["/about", "How it works", "방법론"],
  ["/feedback", "Feedback", "의견과 제안"],
  ["/privacy", "Privacy", "개인정보 처리방침"],
  ["/credits", "Credits & licences", "출처와 라이선스"],
];

export function SiteHeader(): React.JSX.Element {
  const t = useT();
  const router = useRouter();
  const pathname = useLocation().pathname.replace(/(.)\/$/u, "$1");
  const isTab = TABS.some((tab) => tab.to === pathname);
  const title = TITLES.find(([path]) => pathname.startsWith(path));
  return (
    <header className="app-header sticky top-0 z-40 border-b border-border/70 bg-background">
      <div className={cn("mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 pl-3 pr-4", !isNative && "lg:hidden")}>
        {isTab ? (
          <p className="flex min-w-0 items-center gap-2.5 pl-1">
            <Mark className="size-8 shrink-0" />
            <span className="truncate font-serif text-lg font-semibold tracking-tight">Across the Aisle</span>
          </p>
        ) : (
          <div className="flex min-w-0 items-center gap-1">
            <button type="button" onClick={() => { goBack(router); }} aria-label={t("Back", "뒤로")} className="grid size-11 shrink-0 place-items-center rounded-full active:bg-muted">
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <p className="truncate font-serif text-lg font-semibold tracking-tight">{title === undefined ? "Across the Aisle" : t(title[1], title[2])}</p>
          </div>
        )}
        <LanguageSwitch />
      </div>
      {!isNative && (
        <div className="mx-auto hidden h-16 max-w-6xl items-center justify-between px-5 lg:flex">
          <Link to="/" className="flex items-center gap-2.5">
            <Mark className="size-8" />
            <span className="font-serif text-lg font-semibold tracking-tight">Across the Aisle</span>
          </Link>
          <div className="flex items-center gap-1">
            <nav aria-label={t("Main", "주 메뉴")} className="mr-3 flex">
              {WIDE_NAV.map((item) => (
                <Link key={item.to} to={item.to} className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground" }}>
                  {t(item.en, item.ko)}
                </Link>
              ))}
            </nav>
            <LanguageSwitch />
          </div>
        </div>
      )}
    </header>
  );
}
