import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, Compass, Copyright, MessageSquareText, Share2, ShieldCheck } from "lucide-react";

import { MENU_LIST, MenuRow } from "@/components/site/MenuRow";
import { useLang, useT } from "@/i18n/LangContext";
import { SITE_URL } from "@/lib/site";
import { shareText } from "@/native/files";
import { isNative } from "@/native/shell";

export const Route = createFileRoute("/more")({ component: More });

function More(): React.JSX.Element {
  const t = useT();
  const lang = useLang();
  return (
    <div className="mx-auto max-w-2xl space-y-6 px-5 py-8">
      <h1 className="text-4xl font-semibold">{t("More", "더보기")}</h1>
      <ul className={MENU_LIST}>
        <li>
          <Link to="/saved"><MenuRow icon={Bookmark} title={t("Saved", "저장한 항목")} text={t("Your past results and favorite leaders", "지난 결과와 즐겨찾는 지도자")} /></Link>
        </li>
      </ul>
      <ul className={MENU_LIST}>
        <li><Link to="/about"><MenuRow icon={Compass} title={t("How it works", "방법론")} text={t("Scoring, matching, sources and limitations", "점수 계산, 매칭, 출처와 한계")} /></Link></li>
        <li><Link to="/feedback"><MenuRow icon={MessageSquareText} title={t("Feedback & suggestions", "의견과 제안")} /></Link></li>
        {isNative && (
          <li>
            <button type="button" className="block w-full text-left active:bg-muted" onClick={() => { void shareText("Across the Aisle", `${t("Which historical leader do you lead like?", "나는 어떤 역사 속 지도자와 닮았을까?")} ${SITE_URL}`).catch(() => {}); }}>
              <MenuRow icon={Share2} title={t("Share this app", "앱 공유하기")} />
            </button>
          </li>
        )}
      </ul>
      <ul className={MENU_LIST}>
        <li><Link to="/privacy"><MenuRow icon={ShieldCheck} title={t("Privacy policy", "개인정보 처리방침")} /></Link></li>
        <li><Link to="/credits"><MenuRow icon={Copyright} title={t("Credits & licences", "출처와 라이선스")} /></Link></li>
      </ul>
      <p className="text-center text-sm text-muted-foreground">
        Across the Aisle {__APP_VERSION__}
        <br />
        {t("Content updated", "콘텐츠 업데이트")} {new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeStyle: "short" }).format(__BUILD_ID__ * 1000)}
      </p>
    </div>
  );
}
