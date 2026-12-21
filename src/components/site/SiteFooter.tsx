import { Link } from "@tanstack/react-router";

import { useT } from "@/i18n/LangContext";

const LINKS = [
  { to: "/quiz", en: "Take the assessment", ko: "검사 시작하기" },
  { to: "/leaders", en: "Leaders library", ko: "지도자 자료실" },
  { to: "/learn", en: "Learn", ko: "배우기" },
  { to: "/about", en: "How it works", ko: "방법론" },
  { to: "/feedback", en: "Feedback", ko: "의견과 제안" },
  { to: "/privacy", en: "Privacy policy", ko: "개인정보 처리방침" },
  { to: "/credits", en: "Credits & licences", ko: "출처와 라이선스" },
] as const;

/** Website only: the app has the More tab instead. */
export function SiteFooter(): React.JSX.Element {
  const t = useT();
  return (
    <footer className="no-print mt-12 bg-navy-deep text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <p className="font-serif text-xl font-semibold">Across the Aisle</p>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-primary-foreground/75">
          {t(
            "A civic education project for exploring leadership styles in history. A leadership-style match is not the same as agreeing with a politician's policies.",
            "역사 속 리더십 유형을 탐구하는 시민 교육 프로젝트입니다. 리더십 유형이 비슷하다는 것이 그 정치인의 정책에 동의한다는 뜻은 아닙니다.",
          )}
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {LINKS.map((item) => <li key={item.to}><Link to={item.to} className="hover:underline">{t(item.en, item.ko)}</Link></li>)}
        </ul>
      </div>
    </footer>
  );
}
