import { Link, useLocation } from "@tanstack/react-router";

import { useT } from "@/i18n/LangContext";
import { cn } from "@/lib/utils";
import { isNative, tap } from "@/native/shell";

import { TABS } from "./nav-links";

export function TabBar(): React.JSX.Element {
  const t = useT();
  const pathname = useLocation().pathname.replace(/(.)\/$/u, "$1");
  return (
    <nav aria-label={t("Main", "주 메뉴")} className={cn("tab-bar no-print fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card", !isNative && "lg:hidden")}>
      <ul className="mx-auto grid h-16 max-w-xl grid-cols-5">
        {TABS.map((tab) => {
          const active = pathname === tab.to || tab.owns.some((path) => pathname.startsWith(path));
          return (
            <li key={tab.to}>
              <Link
                to={tab.to}
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  tap();
                  if (pathname === tab.to) {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className={cn("flex h-full flex-col items-center justify-center gap-1 text-xs font-semibold", active ? "text-primary" : "text-muted-foreground")}
              >
                <span className={cn("grid h-7 w-14 place-items-center rounded-full transition-colors", active && "bg-accent-soft")}>
                  <tab.icon className="size-5" aria-hidden="true" />
                </span>
                {t(tab.en, tab.ko)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
