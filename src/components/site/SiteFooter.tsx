import { Link } from "@tanstack/react-router";

import { useT } from "@/i18n/LangContext";

import { LEARN_NAV } from "./nav-links";

export function SiteFooter(): React.JSX.Element {
  const t = useT();
  return (
    <footer className="mt-24 bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-xl font-semibold">Across the Aisle</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
            {t(
              "A civic education project for exploring leadership styles in history. A leadership-style match is not the same as agreeing with a politician's policies. This site doesn't tell you what to believe.",
              "역사 속 리더십 유형을 탐구하는 시민 교육 프로젝트입니다. 리더십 유형이 비슷하다는 것이 그 정치인의 정책에 동의한다는 뜻은 아닙니다. 이 사이트는 무엇을 믿어야 하는지 말하지 않습니다.",
            )}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/60">{t("Explore", "둘러보기")}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/quiz" className="hover:underline">{t("Take the assessment", "검사 시작하기")}</Link></li>
            <li><Link to="/leaders" className="hover:underline">{t("Leaders library", "지도자 자료실")}</Link></li>
            <li><Link to="/about" className="hover:underline">{t("Methodology & sources", "방법론과 출처")}</Link></li>
            <li><Link to="/privacy" className="hover:underline">{t("Privacy Policy", "개인정보 처리방침")}</Link></li>
            <li><Link to="/credits" className="hover:underline">{t("Photo credits & licences", "사진 출처와 라이선스")}</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/60">{t("Learn Politics Basics", "정치 기초 배우기")}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {LEARN_NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:underline">{t(item.en, item.ko)}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 px-5 py-5 text-center text-xs text-primary-foreground/60">
        {t(
          "Portraits from Wikimedia Commons. Personality type labels for historical figures are illustrative interpretations, not assessments.",
          "초상 사진 출처: 위키미디어 공용. 역사적 인물의 성격 유형 분류는 예시적 해석이며 검사 결과가 아닙니다.",
        )}
      </div>
    </footer>
  );
}
