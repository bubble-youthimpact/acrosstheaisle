import { Link, useLocation } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useT } from "@/i18n/LangContext";
import { cn } from "@/lib/utils";

import { LanguageSwitch } from "./LanguageSwitch";
import { Mark } from "./Mark";
import { LEARN_NAV, PRIMARY_NAV } from "./nav-links";

/** Pages that belong to a top menu item without sharing its address. */
const SECTIONS: Readonly<Record<string, ReadonlyArray<string>>> = {
  "/quiz": ["/results"],
  "/learn": ["/civic-education", "/discussion", "/workshops"],
};

function isWithin(pathname: string, to: string): boolean {
  return pathname === to || (to !== "/" && pathname.startsWith(`${to}/`));
}

/** Website only: the app has its own header and the bottom bar. */
export function SiteHeader(): React.JSX.Element {
  const [open, setOpen] = useState(false);
  const t = useT();
  const pathname = useLocation().pathname.replace(/(.)\/$/u, "$1");
  const siteName = "Across the Aisle";
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 max-[400px]:gap-2 max-[400px]:px-4">
        <Link to="/" className="flex min-w-0 items-center gap-2.5 max-[400px]:gap-2" aria-label={t("Across the Aisle home", "Across the Aisle 홈")}>
          <Mark className="size-8 shrink-0" />
          <span className="truncate font-serif text-lg font-semibold tracking-tight max-[400px]:text-base max-[350px]:text-sm">{siteName}</span>
        </Link>
        <div className="flex items-center gap-2 max-[400px]:gap-1">
          <nav aria-label={t("Main", "주 메뉴")} className="hidden items-center gap-1 lg:flex">
            {PRIMARY_NAV.map((item) => {
              const current = [item.to, ...(SECTIONS[item.to] ?? [])].some((to) => isWithin(pathname, to));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground",
                    current ? "text-foreground after:absolute after:inset-x-3 after:-bottom-3.5 after:h-0.5 after:bg-accent" : "text-muted-foreground",
                  )}
                >
                  {t(item.en, item.ko)}
                </Link>
              );
            })}
            <Button asChild size="sm" className="ml-2">
              <Link to="/quiz">{t("Start assessment", "검사 시작")}</Link>
            </Button>
          </nav>
          <LanguageSwitch />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="min-h-11 min-w-11 lg:hidden" aria-label={t("Open menu", "메뉴 열기")}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="overflow-y-auto bg-background">
              <SheetHeader>
                <SheetTitle className="font-serif">{siteName}</SheetTitle>
              </SheetHeader>
              <nav aria-label={t("Mobile", "모바일 메뉴")} className="flex flex-col gap-1 px-4">
                {[{ to: "/" as const, en: "Home", ko: "홈" }, ...PRIMARY_NAV, ...LEARN_NAV.filter((item) => item.to !== "/compare" && item.to !== "/timelines")].map((item) => (
                  <Link
                    key={`${item.to}-${item.en}`}
                    to={item.to}
                    onClick={() => {
                      setOpen(false);
                    }}
                    className={cn(
                      "rounded-md px-3 py-3 text-base font-medium hover:bg-muted",
                      (isWithin(pathname, item.to) || (item.to === "/quiz" && pathname === "/results")) && "bg-accent-soft font-semibold",
                    )}
                  >
                    {t(item.en, item.ko)}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
