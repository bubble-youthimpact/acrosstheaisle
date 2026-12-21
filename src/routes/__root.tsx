import { createRootRoute, Link, Outlet, useMatches, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

import { AppHeader } from "@/components/site/AppHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { TabBar } from "@/components/site/TabBar";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { LangContext, useT } from "@/i18n/LangContext";
import { isNative } from "@/native/shell";
import { getState, useAppState } from "@/native/store";

export const Route = createRootRoute({
  beforeLoad: () => ({ lang: getState().lang }),
  component: RootComponent,
  notFoundComponent: () => <Problem en="Page not found" ko="페이지를 찾을 수 없습니다" />,
  errorComponent: ({ reset }) => <Problem en="This page didn't load" ko="페이지를 불러오지 못했습니다" onRetry={reset} />,
});

function Problem({ en, ko, onRetry }: { readonly en: string; readonly ko: string; readonly onRetry?: () => void }): React.JSX.Element {
  const t = useT();
  const router = useRouter();
  return (
    <div className="mx-auto max-w-md px-5 py-24 text-center">
      <h1 className="text-2xl font-semibold">{t(en, ko)}</h1>
      <div className="mt-6 flex justify-center gap-3">
        {onRetry !== undefined && (
          <Button variant="outline" onClick={() => { void router.invalidate(); onRetry(); }}>{t("Try again", "다시 시도")}</Button>
        )}
        <Button asChild><Link to="/">{t("Go home", "홈으로 가기")}</Link></Button>
      </div>
    </div>
  );
}

function RootComponent(): React.JSX.Element {
  const { lang } = useAppState();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const title = useMatches({ select: (matches) => matches.flatMap((match) => match.meta ?? []).findLast((tag) => tag?.title !== undefined)?.title });
  useEffect(() => {
    document.title = title ?? "Across the Aisle";
  }, [title]);
  return (
    <LangContext.Provider value={lang}>
      {/* The column is at least as tall as the window, so the footer sits at the bottom even on short pages. */}
      <div className="flex min-h-screen flex-col">
        {isNative ? <AppHeader /> : <SiteHeader />}
        <main className="app-main flex-1">
          <Outlet />
        </main>
        {isNative ? <TabBar /> : <SiteFooter />}
      </div>
      {isNative ? <Toaster position="top-center" offset={{ top: "calc(var(--inset-top) + 4rem)" }} mobileOffset={{ top: "calc(var(--inset-top) + 4rem)" }} /> : <Toaster />}
    </LangContext.Provider>
  );
}
