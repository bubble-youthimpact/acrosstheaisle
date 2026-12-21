import type { LucideIcon } from "lucide-react";

import { GraduationCap, House, Library, Menu, SquareCheckBig } from "lucide-react";

export interface Tab {
  readonly to: "/" | "/quiz" | "/leaders" | "/learn" | "/more";
  readonly icon: LucideIcon;
  readonly en: string;
  readonly ko: string;
  /** Pages that keep this tab lit. */
  readonly owns: ReadonlyArray<string>;
}

export const TABS: ReadonlyArray<Tab> = [
  { to: "/", icon: House, en: "Home", ko: "홈", owns: [] },
  { to: "/quiz", icon: SquareCheckBig, en: "Quiz", ko: "검사", owns: ["/results"] },
  { to: "/leaders", icon: Library, en: "Leaders", ko: "지도자", owns: ["/leaders/", "/compare"] },
  { to: "/learn", icon: GraduationCap, en: "Learn", ko: "배우기", owns: ["/civic-education", "/timelines", "/discussion", "/workshops"] },
  { to: "/more", icon: Menu, en: "More", ko: "더보기", owns: ["/saved", "/about", "/feedback", "/privacy", "/credits"] },
];

export interface NavItem {
  readonly to: "/" | "/quiz" | "/leaders" | "/compare" | "/timelines" | "/learn" | "/civic-education" | "/discussion" | "/workshops" | "/feedback" | "/about";
  readonly en: string;
  readonly ko: string;
}

/** The website's top menu. The app uses TABS instead. */
export const PRIMARY_NAV: ReadonlyArray<NavItem> = [
  { to: "/quiz", en: "Assessment", ko: "검사" },
  { to: "/leaders", en: "Leaders", ko: "지도자" },
  { to: "/compare", en: "Compare", ko: "비교" },
  { to: "/timelines", en: "Timelines", ko: "연표" },
  { to: "/learn", en: "Learn", ko: "배우기" },
  { to: "/about", en: "Methodology", ko: "방법론" },
];

export const LEARN_NAV: ReadonlyArray<NavItem> = [
  { to: "/civic-education", en: "Learn Politics Basics", ko: "정치 기초 배우기" },
  { to: "/timelines", en: "Historical timelines", ko: "역사 연표" },
  { to: "/compare", en: "Leadership comparison", ko: "리더십 비교" },
  { to: "/discussion", en: "Discussion questions", ko: "토론 질문" },
  { to: "/workshops", en: "Workshop materials", ko: "워크숍 자료" },
  { to: "/feedback", en: "Feedback & suggestions", ko: "의견과 제안" },
];
